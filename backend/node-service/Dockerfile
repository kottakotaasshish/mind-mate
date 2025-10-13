FROM node:20-slim

# app directory
WORKDIR /app

# install deps
COPY package*.json ./
RUN npm install --omit=dev

# copy rest of code
COPY . .

# expose port
EXPOSE 3000

# start app
CMD ["npm", "start"]
