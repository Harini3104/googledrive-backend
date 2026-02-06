# Google Drive Clone – Backend

## Tech Stack
- Node.js
- Express.js
- AWS S3 (Private Bucket)
- MongoDB (Atlas supported)

## Description
This backend handles secure file uploads and stores files in a private AWS S3 bucket.
File metadata is managed using MongoDB. The system is designed to support MongoDB Atlas
for cloud deployment.

## Features
- Secure file upload
- AWS S3 private storage
- MongoDB integration
- Environment variable based configuration

## Setup
1. Clone the repository
2. Configure environment variables using `.env.example`
3. Run `npm install`
4. Run `node server.js`
