FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

ENV PORT=4111
ENV HOST=0.0.0.0
EXPOSE 4111

CMD ["npm", "run", "dev"]
