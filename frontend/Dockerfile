FROM node:18

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

RUN npm run build

# Serve with simple server
RUN npm install -g serve

CMD ["serve", "-s", "dist/frontend", "-l", "4200"]