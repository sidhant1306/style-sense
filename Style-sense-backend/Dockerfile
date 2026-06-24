#build phase : 

FROM maven:3.9.6-eclipse-temurin-21 AS builder

WORKDIR /app

COPY pom.xml

#save the pom.xml permanently(offline) in the cache : 
RUN mvn dependency:go-offline -B

#copy the source code now : 

COPY src ./src

# DskipTests is used because without it the compilation will fail because of database not being set up yet 
RUN mvn clean package -DskipTests

# running phase : 

#now we only need the jre no need of other things like maven, jdk etc its already installed in the building phase : 
# alpine is just a small environment of ubuntu

FROM eclipse-temurin:21:jre-alpine AS runtime

WORKDIR /app

# copy all the jar files from the backend and save them into a single file app.jar

COPY --from=builder /app/target/*.jar app.jar


RUN apk add --no-cache curl

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "app.jar"]
