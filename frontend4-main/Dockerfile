# Base image
FROM node:18-alpine AS base

# Create app folder
WORKDIR /frontend/app

# Copy only package files first
COPY package*.json ./

# Install dependencies inside container
RUN npm install

# Copy source files (public, src, config)
COPY public ./public
COPY src ./src
COPY *.json ./
COPY .env* ./

# Build the app
RUN npm run build

# Expose port
EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

# Start app
CMD npm run start
