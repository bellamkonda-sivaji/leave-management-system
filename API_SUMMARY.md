# API Summary (Endpoints)

Auth (basic)
- POST /auth/login  -> { email, password }  -> { access_token }

Employees
- POST /employees/seed  -> seed sample users
- GET /employees/me/leave-balance -> my leave balances

Leaves
- POST /leaves  -> apply for new leave
- GET /leaves  -> get my leave history
- GET /leaves/:id -> get specific leave
- DELETE /leaves/:id -> cancel leave

Approvals
- GET /approvals/pending -> get leaves pending my approval
- POST /approvals/leaves/:id/approve -> { approverType, comments }
- POST /approvals/leaves/:id/reject -> { approverType, comments }
- GET /approvals/leaves/:id/approval-history -> audit trail

Admin
- GET /admin/leave-summary
- GET /admin/pending-approvals
