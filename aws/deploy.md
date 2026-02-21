# AWS Deployment Notes (Simple)

## Architecture
- **Frontend (React SPA):** Host on **AWS Amplify Hosting** (or S3 + CloudFront).
- **Backend (Spring Boot):** Deploy container on **Elastic Beanstalk (Docker)** or **ECS Fargate**.
- **CORS:** Set `app.cors.allowed-origin` in backend to your frontend domain.

## Backend deploy (Elastic Beanstalk with Docker)
1. Build and push backend image to Amazon ECR.
2. Create Elastic Beanstalk Docker environment.
3. Configure environment variable:
   - `APP_CORS_ALLOWED_ORIGIN=https://<your-frontend-domain>`
4. Expose port `8080`.

## Frontend deploy (Amplify)
1. Connect repo in AWS Amplify.
2. Set build path to `frontend/`.
3. Set environment variable:
   - `VITE_API_BASE_URL=https://<your-backend-domain>`
4. Deploy and verify API calls.

## Minimum IAM/Network
- Backend security group: allow inbound `8080` from ALB only.
- Enable HTTPS with ACM certs on frontend and backend load balancers.

## Local smoke test before AWS
```bash
docker compose up --build
```
- Frontend: http://localhost:5173
- Backend API: http://localhost:8080/api/employers
