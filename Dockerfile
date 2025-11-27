FROM node:18-alpine

# Create app directory
WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm install --production

# Copy source
COPY . .

# Default port (can be overridden by environment)
ENV PORT=3000

EXPOSE 3000

CMD [ "npm", "start" ]
