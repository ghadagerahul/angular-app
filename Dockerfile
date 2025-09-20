# Stage 1: Build the Angular app
FROM node:22.16.0-alpine as build
WORKDIR /usr/src/app

COPY package*.json ./
RUN npm ci
COPY . .

# Build the app for production
RUN npm run build -- --configuration production

# Stage 2: Serve the build with Nginx
FROM nginx:alpine as final

# Copy the built Angular files from build stage to Nginx html folder
COPY --from=build /usr/src/app/dist/Angular-App/browser /usr/share/nginx/html

# Expose port
EXPOSE 9090

# Run Nginx
CMD ["nginx", "-g", "daemon off;"]
