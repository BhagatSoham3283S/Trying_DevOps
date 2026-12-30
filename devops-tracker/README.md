# DevOps Journey Tracker

A static HTML, CSS and JS app used as a base for learning DevOps.

## Run
Open `src/index.html` in a browser, or serve it:

    python3 -m http.server 8080 --directory src

## Test (Node 18 or newer, no packages to install)

    node --test

## Roadmap
| Step | Task | Done when |
|------|------|-----------|
| Git | `git init`, commit, push to GitHub, use a feature branch and pull request | Change is merged through a PR |
| CI | GitHub Actions workflow that runs `node --test` | A broken test blocks the merge |
| CD | Deploy `src/` to GitHub Pages; write version and environment into `js/config.js` | Footer shows the new version |
| Docker | Dockerfile using `nginx:alpine` that copies `src/` | App opens from a container |
| Kubernetes | Deployment, Service, ConfigMap for `config.js` (try minikube) | 2 replicas running |
| Terraform | Start locally with the Docker provider | `terraform apply` starts the app |
| Ansible | Playbook that installs Docker and runs the container on a Linux VM | A second run changes nothing |
| AWS | Terraform for EC2 (or S3 + CloudFront for the static site) | Public URL works; `terraform destroy` cleans up |

Before using AWS, set a budget alert and destroy resources after practice.
