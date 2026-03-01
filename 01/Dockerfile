FROM alpine:latest

COPY . /app
WORKDIR /app

RUN apk update && apk add openjdk25
RUN javac Main.java

CMD ["java", "Main"]
