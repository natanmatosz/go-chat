FROM nginx:latest

WORKDIR /www/html

COPY ./client .

COPY ./.docker/nginx/default.conf /etc/nginx/conf.d/default.conf

EXPOSE 80