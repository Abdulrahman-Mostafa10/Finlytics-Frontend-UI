FROM node:22.18.0-slim

# Create non-root user
RUN useradd --create-home --shell /bin/bash finlytics-frontend

WORKDIR /app

# Install dependencies first (better caching)
COPY package*.json ./
RUN npm install --legacy-peer-deps

# Copy rest of the app
COPY . .

# Use Docker-specific env file (passed from compose)
ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL

# Fix permissions for node_modules and vite binary
RUN chown -R finlytics-frontend:finlytics-frontend /app && \
    chmod -R 755 /app/node_modules/.bin

USER finlytics-frontend

# Dev environment
ENV NODE_ENV=development
ENV PORT=5173

EXPOSE 5173

# Run vite dev server
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
