# syntax=docker/dockerfile:1
# Zeabur: This is a custom Dockerfile based on a reference implementation.
FROM node:22-alpine AS builder

WORKDIR /app

# Set the frontend API base URL environment variable
ENV VITE_API_URL="https://justin-store-bk.zeabur.app"

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the source code
COPY . .

# Ensure no .env files are present, so the build uses the ENV variable above
RUN rm -f .env .env.local .env.*.local .env.production .env.development

# Build the frontend application
RUN echo "Building with VITE_API_URL=$VITE_API_URL" && \
    npm run build

# Production stage - use Nginx to serve static files
FROM nginx:alpine

# Copy the built application from the builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Configure Nginx for a Single Page Application (SPA)
# This ensures that all routes are directed to index.html
RUN echo 'server {' > /etc/nginx/conf.d/default.conf && \
    echo '    listen 8080;' >> /etc/nginx/conf.d/default.conf && \
    echo '    server_name localhost;' >> /etc/nginx/conf.d/default.conf && \
    echo '    root /usr/share/nginx/html;' >> /etc/nginx/conf.d/default.conf && \
    echo '    index index.html;' >> /etc/nginx/conf.d/default.conf && \
    echo '    location / {' >> /etc/nginx/conf.d/default.conf && \
    echo '        try_files $uri $uri/ /index.html;' >> /etc/nginx/conf.d/default.conf && \
    echo '    }' >> /etc/nginx/conf.d/default.conf && \
    echo '}' >> /etc/nginx/conf.d/default.conf

# Expose port 8080
EXPOSE 8080

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]