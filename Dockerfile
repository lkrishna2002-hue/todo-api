FROM node:20-alpine

# create app directory
WORKDIR /app

# install dependencies
COPY package*.json ./
RUN npm install --only=production

# copy source code
COPY . .

# app listens on this port
EXPOSE 3000

# start command
CMD ["npm", "start"]
