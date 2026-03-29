FROM node:22.17.0-alpine

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

EXPOSE ''''
CMD ["npm", "run", "preview", "--", "--host", "0.0.0.0"]