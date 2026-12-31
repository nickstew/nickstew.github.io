FROM httpd:2.4-alpine

COPY httpd.conf /usr/local/apache2/conf/httpd.conf
COPY ./build/ /usr/local/apache2/htdocs/

RUN httpd -t

EXPOSE 80 443