# Leave Management System (NestJS + TypeORM)

This repository is a completed assignment scaffold for an **Office Leave Management System** (two-stage approval: Reporting Manager -> HR Manager).

## What is included
- NestJS project structure with TypeORM entities
- JWT authentication (basic)
- Employee, Leave, Approval modules (controllers, services, DTOs)
- Business rules implemented (leave quotas, notice period, medical certificate rules, no self-approval)
- Audit trail with LeaveApproval records
- Sample unit tests for approval workflow and integration test skeletons
- README with setup and API summary

## Quick start
1. Copy `.env.example` to `.env` and update DB credentials
2. `npm install`
3. To seed the data run    `npm run seed`
3. Run migrations: `npm run migration:run` (or use synchronize=true for dev)
4. `npm run start:dev`
5. Use Postman or the provided endpoints

## Tests
Run `npm test`  

