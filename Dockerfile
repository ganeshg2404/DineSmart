
# ==========================================
# DINESMART - CLOUD DEPLOYMENT
# ==========================================

# STAGE 1 - BUILD APPLICATION

FROM eclipse-temurin:21-jdk AS build

WORKDIR /app

COPY backend/ ./backend/

# Copy latest frontend files

RUN mkdir -p backend/src/main/resources/static

COPY css/ backend/src/main/resources/static/css/
COPY js/ backend/src/main/resources/static/js/
COPY images/ backend/src/main/resources/static/images/
COPY *.html backend/src/main/resources/static/

# Build Spring Boot application

WORKDIR /app/backend

RUN chmod +x mvnw

RUN ./mvnw clean package -DskipTests


# STAGE 2 - RUN APPLICATION

FROM eclipse-temurin:21-jre

WORKDIR /app

RUN groupadd --system dinesmart && \
    useradd --system --gid dinesmart dinesmart

COPY --from=build /app/backend/target/*.jar /app/app.jar

ENV PORT=8080

ENV SERVER_ADDRESS=0.0.0.0

ENV COOKIE_SECURE=true

EXPOSE 8080

USER dinesmart

ENTRYPOINT ["java", "-jar", "/app/app.jar"]
