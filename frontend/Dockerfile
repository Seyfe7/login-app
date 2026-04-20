FROM node:20-alpine

WORKDIR /app

COPY package*.json ./

# Fix slow network (important in your environment)
RUN npm config set registry https://registry.npmmirror.com

RUN npm install

COPY . .

RUN npm run build

# Fix Angular SSR output
RUN cp dist/frontend/browser/index.csr.html dist/frontend/browser/index.html

RUN npm install -g serve

CMD ["serve", "-s", "dist/frontend/browser", "-l", "4200", "--single"]
