FROM postgres:16-alpine
# init.sql runs automatically the first time the database starts
COPY init.sql /docker-entrypoint-initdb.d/init.sql
