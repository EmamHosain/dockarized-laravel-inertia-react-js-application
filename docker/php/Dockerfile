FROM php:8.4-fpm

# ------------------------
# System dependencies
# ------------------------

RUN apt-get update && apt-get install -y \
    unzip git curl libzip-dev zip default-mysql-client gnupg \
    && docker-php-ext-install pdo pdo_mysql zip
# ------------------------
# Redis
# ------------------------
RUN pecl install redis && docker-php-ext-enable redis

# ------------------------
# Xdebug
# ------------------------
RUN pecl install xdebug \
    && docker-php-ext-enable xdebug \
    && echo "xdebug.mode=off" > /usr/local/etc/php/conf.d/xdebug.ini



RUN curl -fsSL https://deb.nodesource.com/setup_25.x | bash - \
    && apt-get install -y nodejs


# ------------------------
# Composer
# ------------------------
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

WORKDIR /var/www


# -----------------------------------
# Copy full project
# -----------------------------------
COPY ./src ./
RUN composer install
RUN npm install

# ------------------------
# Env template
# ------------------------
COPY ./docker/php/.env.docker /usr/local/etc/.env.docker

# ------------------------
# Entry point
# ------------------------
COPY ./docker/php/php-entrypoint.sh /usr/local/bin/php-entrypoint.sh


RUN chmod +x /usr/local/bin/php-entrypoint.sh \
    && sed -i 's/\r$//' /usr/local/bin/php-entrypoint.sh


ENTRYPOINT ["php-entrypoint.sh"]

EXPOSE 9000 3000

CMD ["php-fpm", "-F"]