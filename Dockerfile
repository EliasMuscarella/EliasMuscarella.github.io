#Get latest build of node
FROM node:22-alpine as build

#Set Working Director
WORKDIR /app

#Get dependencies
COPY package*.json ./

#Install depends
RUN npm ci

#Install Angular
RUN npm install -g @angular/cli

##Copy Files
COPY . .

#Build the application
RUN npm run build -- --configuration=production

#Install Nginx to serve html to client
FROM nginx:alpine

#Copy config
COPY ./nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/personal-portfolio/browser/ usr/share/nginx/html


#Expose port 80
EXPOSE 8080
