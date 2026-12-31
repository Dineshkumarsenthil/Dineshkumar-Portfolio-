import { Cloud, Blocks, Container, Workflow, Activity, Terminal } from 'lucide-react'
export const domains = [
  { name: 'Cloud Infrastructure', short: 'Cloud', Icon: Cloud, color: '#168BEA', tech: ['AWS', 'EC2', 'S3', 'IAM', 'VPC', 'CloudWatch', 'Lambda'], text: 'Compute, storage, networking, identity and events on AWS.', proof: 'AWS DevOps internship at Palle Technologies; self-healing EC2 project.' },
  { name: 'Infrastructure as Code', short: 'IaC', Icon: Blocks, color: '#55D8FF', tech: ['Terraform', 'Ansible'], text: 'Infrastructure described in files that can be reviewed and repeated.', proof: 'Terraform: internship and self-healing EC2 project.' },
  { name: 'Containerization & Orchestration', short: 'Containers', Icon: Container, color: '#7AA2FF', tech: ['Docker', 'Kubernetes', 'Helm'], text: 'Packaging applications and running them consistently.', proof: 'Internship containerisation; GitOps and ShopEase projects.' },
  { name: 'CI/CD & GitOps', short: 'CI/CD', Icon: Workflow, color: '#9FE8FF', tech: ['Jenkins', 'Argo CD', 'Git', 'GitHub'], text: 'Automated, traceable paths from commit to deployment.', proof: 'Jenkins pipelines at internship; Argo CD GitOps project.' },
  { name: 'Monitoring & Observability', short: 'Monitoring', Icon: Activity, color: '#3FC1C9', tech: ['Prometheus', 'Grafana'], text: 'Metrics and dashboards that show how systems behave.', proof: 'Listed skill; related AWS monitoring used CloudWatch during the internship.' },
  { name: 'Programming & Systems', short: 'Systems', Icon: Terminal, color: '#B7C7FF', tech: ['Python', 'Bash', 'Linux', 'FastAPI', 'MySQL'], text: 'Scripting, operating systems and backend services.', proof: 'ShopEase microservices; Linux deployments during internship.' },
]
export const index = [
  ['Cloud', 'AWS · EC2 · S3 · IAM · VPC · Lambda · CloudWatch · SNS · EventBridge'],
  ['DevOps', 'Docker · Kubernetes · Terraform · Ansible · Jenkins · Git · GitHub · Argo CD · Helm · GitOps'],
  ['Programming', 'Python · Bash · Shell Scripting · Linux · Ubuntu'],
  ['Monitoring', 'Prometheus · Grafana'],
  ['Backend', 'FastAPI · MySQL · SQLAlchemy · Alembic · REST APIs · JWT · Docker Compose'],
]
