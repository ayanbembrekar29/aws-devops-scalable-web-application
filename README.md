# AWS DevOps – Scalable Web Application

## Project Overview

This project focuses on designing, deploying, and automating a highly available, scalable, and secure web application using Amazon Web Services (AWS) and DevOps practices.

The application infrastructure uses an Application Load Balancer (ALB) to distribute incoming traffic across multiple Amazon EC2 instances. An Auto Scaling Group automatically adjusts the number of instances based on CPU utilization to maintain application availability and performance.

The project also incorporates continuous integration and continuous deployment (CI/CD), containerization, Infrastructure as Code (IaC), centralized monitoring, and automated notifications.

## Project Objectives

- Build a highly available and scalable web application on AWS.
- Implement load balancing and automatic scaling.
- Monitor infrastructure performance and application health.
- Configure automated email alerts for high CPU utilization.
- Automate application deployment through a CI/CD pipeline.
- Containerize the application using Docker.
- Provision and manage AWS infrastructure using Terraform.
- Apply security best practices to AWS resources.

## Architecture Overview

### Application Traffic Flow

User → Application Load Balancer → Target Group → EC2 Instances

### Monitoring and Alerting Flow

EC2 Metrics → Amazon CloudWatch → CloudWatch Alarms → Amazon SNS → Email Notifications

### DevOps CI/CD Flow

Developer → GitHub → Jenkins → Build and Test → Docker → AWS Deployment

## AWS Services and Technologies

| Service / Technology | Purpose |
|---|---|
| Amazon EC2 | Hosting application servers |
| Application Load Balancer | Distributing incoming traffic |
| Target Groups | Managing registered instances and health checks |
| Auto Scaling Group | Automatically adjusting EC2 capacity |
| Launch Template | Defining EC2 launch configuration |
| Amazon CloudWatch | Infrastructure monitoring and dashboards |
| CloudWatch Alarms | Detecting high CPU utilization |
| Amazon SNS | Email notifications |
| AWS VPC | Network infrastructure |
| Security Groups | Controlling network access |
| GitHub | Source code management |
| Jenkins | CI/CD automation |
| Docker | Application containerization |
| Terraform | Infrastructure as Code |
| Apache HTTP Server | Hosting the web application |
| Amazon Linux 2023 | EC2 operating system |

## Implemented Features

- Created and configured EC2 web servers.
- Configured an Application Load Balancer.
- Created Target Groups and configured health checks.
- Implemented a Launch Template.
- Configured an Auto Scaling Group across two Availability Zones.
- Implemented CPU-based target tracking scaling with a 50% target.
- Tested automatic scale-out and scale-in.
- Created a CloudWatch monitoring dashboard.
- Configured CPU utilization alarms with a 70% threshold.
- Integrated Amazon SNS for email notifications.
- Restricted EC2 HTTP access to the Application Load Balancer security group.
- Restricted SSH access to the user's IP address.

## DevOps Implementation Scope

The project also includes the following DevOps implementation components:

- Jenkins-based CI/CD pipeline.
- Automated application build, testing, and deployment.
- Docker image creation and container management.
- Terraform-based AWS infrastructure provisioning.
- Integration of source control, build automation, and deployment workflows.

## Project Learning Outcomes

- Understanding AWS cloud infrastructure.
- Hands-on experience with high availability and scalability.
- Practical implementation of load balancing and Auto Scaling.
- Infrastructure monitoring and alert configuration.
- AWS networking and security management.
- CI/CD pipeline development.
- Containerization and Infrastructure as Code.

## Author

**Ayan Bembrekar**

**Project Domain:** Cloud Computing and DevOps

**Cloud Platform:** Amazon Web Services (AWS) 
