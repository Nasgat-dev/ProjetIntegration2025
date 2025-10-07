# Stage 1: Build the Next.js app
FROM node:18-alpine AS builder

# Set working directory
WORKDIR /app

# Copy dependencies and install
COPY package.json package-lock.json ./
RUN npm ci

# Copy the rest of the project
COPY . .

# Build the app for production
RUN npm run build

# Stage 2: Run the Next.js app
FROM node:18-alpine AS runner

# Set working directory
WORKDIR /app

# Copy the built app from previous stage
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/package.json ./package.json

# Install only production dependencies
RUN npm install --omit=dev

# Expose the port Next.js will run on
EXPOSE 3000

# Start the Next.js app
CMD ["npm", "start"]
