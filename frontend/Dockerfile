FROM node:18-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

ARG VITE_API_USER_SERVICE=http://localhost:3001/api
ARG VITE_API_SCHEDULE_SERVICE=http://localhost:3004/api
ARG VITE_API_SUBSCRIPTION_SERVICE=http://localhost:3006/api
ARG VITE_API_GATEWAY=http://localhost:4000/graphql

ENV VITE_API_USER_SERVICE=$VITE_API_USER_SERVICE
ENV VITE_API_SCHEDULE_SERVICE=$VITE_API_SCHEDULE_SERVICE
ENV VITE_API_SUBSCRIPTION_SERVICE=$VITE_API_SUBSCRIPTION_SERVICE
ENV VITE_API_GATEWAY=$VITE_API_GATEWAY

RUN npm run build

FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html

COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
