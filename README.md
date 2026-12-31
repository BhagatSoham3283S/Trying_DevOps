# QuickSeat

A movie ticket booking page in HTML, CSS and JS, used as a base for learning DevOps.
Bookings are saved in each browser only; sharing them between users needs a backend and database.

## Run
Serve it over HTTP (opening the file directly will not work):

    python3 -m http.server 8080 --directory src

Open http://localhost:8080

## Test

    node --test

## DevOps roadmap
| Step | Task |
|------|------|
| Git | Commit, push to GitHub, merge through a pull request |
| CI/CD | Run tests on each pull request, then deploy `src/` |
| Docker | Serve `src/` with `nginx:alpine` |
| Kubernetes | Deployment and Service; write each pod's name into `instance.json` |
| Terraform, Ansible | Create and configure the server as code |
| AWS | Host on EC2 or S3 + CloudFront; set a budget alert first |
