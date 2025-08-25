# Stage 1: Build React app
FROM node:20 AS build

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Serve with nginx
FROM nginx:alpine

# Copy built frontend to nginx html dir
COPY --from=build /app/dist /usr/share/nginx/html

# Expose port
EXPOSE 5173

# Default nginx command
CMD ["nginx", "-g", "daemon off;"]
