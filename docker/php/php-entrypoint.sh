#!/bin/sh
set -e

cd /var/www

echo "Bootstrapping Laravel..."

# -----------------------------------
# 1. Install Laravel if missing
# -----------------------------------

if [ ! -f artisan ]; then
    echo "Laravel not found. Installing..."

    rm -rf temp

    composer create-project laravel/laravel temp

    echo "Moving Laravel files..."

    mv temp/* .
    mv temp/.[!.]* . 2>/dev/null || true

    rm -rf temp
fi

# -----------------------------------
# 2. Ensure correct .env (IMPORTANT)
# -----------------------------------
if [ ! -f .env ]; then
    echo "Creating .env..."
    cp /usr/local/bin/.env.docker .env
fi

# -----------------------------------
# 4. Fix permissions
# -----------------------------------
echo "Fixing permissions..."
chown -R www-data:www-data storage bootstrap/cache || true
chmod -R 775 storage bootstrap/cache || true

# -----------------------------------
# 5. Generate app key
# -----------------------------------
if ! grep -q "^APP_KEY=" .env || grep -q "^APP_KEY=$" .env; then
    echo "Generating app key..."
    php artisan key:generate --force
fi

# -----------------------------------
# 6. Wait for MySQL
# -----------------------------------
echo "Waiting for MySQL..."

until php -r "
try {
    new PDO('mysql:host=mysql;dbname=laravel_db', 'user', 'user123');
    echo 'DB connected\n';
} catch (Exception \$e) {
    exit(1);
}
"; do
    sleep 2
done

# -----------------------------------
# 7. Run migrations (background)
# -----------------------------------
(
    echo "Running migrations..."
    php artisan migrate --force || true

    echo "Clearing config cache..."
    php artisan config:clear || true
) &


if [ "$CONTAINER_ROLE" = "app" ]; then

  if [ ! -d /var/www/vendor ]; then
    echo "install composer..."
    composer install
  fi

  if [ ! -d /var/www/node_modules ]; then
    echo "install npm..."
    npm install
  fi

  echo "starting vite dev server..."
  npm run dev -- --host 0.0.0.0 > /tmp/vite.log 2>&1 &

  exec php-fpm -F
fi


if [ "$CONTAINER_ROLE" = "queue" ]; then
    echo "Waiting for vendor..."

    while [ ! -f /var/www/vendor/autoload.php ]; do
        echo "Vendor not ready, waiting..."
        sleep 2
    done

    echo "Starting queue worker..."
    exec php artisan queue:work redis --tries=3 --timeout=90
fi


if [ "$CONTAINER_ROLE" = "scheduler" ]; then
    echo "Waiting for vendor..."

    while [ ! -f /var/www/vendor/autoload.php ]; do
        echo "Vendor not ready, waiting..."
        sleep 2
    done

    echo "Starting scheduler..."
    exec php artisan schedule:work
fi

