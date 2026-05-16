FROM nginx:stable-alpine

WORKDIR /var/www

COPY ./src .

COPY ./docker/nginx/default.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
