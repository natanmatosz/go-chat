FROM golang:1.25.1-alpine as builder

WORKDIR /www/html

COPY . /www/html/

RUN go mod download

RUN CGO_ENABLED=0 GOOS=linux go build -o ./main ./main.go

FROM gcr.io/distroless/static-debian12

COPY --from=builder /www/html/main .

CMD [ "./main" ]