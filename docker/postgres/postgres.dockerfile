FROM golang:1.22-alpine AS builder

RUN apk add --no-cache git build-base
RUN git clone https://github.com/wal-g/wal-g.git
WORKDIR /go/wal-g
RUN make install && make deps && make pg_build

FROM postgres:17-alpine

RUN apk add --no-cache ca-certificates lzo bash

COPY --from=builder /go/wal-g/main/pg/wal-g /usr/local/bin/wal-g
RUN chmod +x /usr/local/bin/wal-g

# Create backup scripts
RUN mkdir -p /backup-scripts

COPY backup-scripts/* /backup-scripts/
RUN chmod +x /backup-scripts/backup.sh /backup-scripts/restore.sh

RUN mkdir -p /var/lib/postgresql/wal-g && \
  chown -R postgres:postgres /var/lib/postgresql/wal-g && \
  chmod 750 /var/lib/postgresql/wal-g

# Modified postgresql.conf
COPY postgresql.conf /etc/postgresql/postgresql.conf
COPY pg_hba.conf /etc/postgresql/pg_hba.conf

# Add initialization script to create a replication user
COPY initdb.sql /docker-entrypoint-initdb.d/
RUN chmod +x /docker-entrypoint-initdb.d/initdb.sql

USER postgres
CMD ["postgres", "-c", "config_file=/etc/postgresql/postgresql.conf"]

