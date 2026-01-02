FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install --production

# Install wget untuk healthcheck
RUN apk add --no-cache wget

COPY . .

EXPOSE 3003

CMD ["npm", "start"]
