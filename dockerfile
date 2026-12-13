# Use nginx optimized for ARM (Raspberry Pi)
FROM arm64v8/nginx:alpine

# Copy the React build output into nginx's web folder
COPY build/ /usr/share/nginx/html

# Copy custom nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 80
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]