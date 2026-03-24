# Backend Dockerfile
FROM node:20-alpine

WORKDIR /app

# install dependencies
COPY package*.json ./
RUN npm ci

# copy source
COPY . .

# build typescript
RUN npm run build

EXPOSE 4000

CMD ["npm", "start"]
