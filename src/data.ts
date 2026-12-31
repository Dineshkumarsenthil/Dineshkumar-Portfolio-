// Edit this file to update the site. Empty values are hidden, never shown as placeholders.
export const profile = {
  name: 'Dineshkumar',
  title: 'Cloud & DevOps Engineer',
  github: 'https://github.com/Dineshkumarsenthil',
  linkedin: 'https://www.linkedin.com/in/dineshkumar-senthilkumar/',
  email: 'dineshkumarsenthilk123@gmail.com',
  phone: '+91 6379797538',
  location: 'Salem, Tamil Nadu, India',
}
export type Project = { name: string; objective: string; problem: string; text: string; decision: string; tech: string[]; flow: string[]; repo: string }
const gh = (r: string) => `${profile.github}/${r}`
export const projects: Project[] = [
  { name: 'Self-Healing AWS Infrastructure', objective: 'Recover a stopped EC2 instance automatically.', problem: 'A stopped EC2 instance stays down until someone notices.', text: 'Terraform provisions the resources and IAM role. An EventBridge rule detects the state change and Lambda starts the instance again.', decision: 'React to state events instead of polling.', tech: ['Terraform', 'AWS', 'Lambda', 'IAM', 'EventBridge', 'SNS (planned)'], flow: ['EC2', 'EventBridge', 'Lambda', 'Recovery'], repo: gh('aws-self-healing-ec2-terraform') },
  { name: 'Kubernetes GitOps Workflow', objective: 'Deploy and roll back applications from Git.', problem: 'Manual deployments drift from what is recorded in Git.', text: 'Argo CD syncs a Helm-packaged app from Git, with release and rollback scripts. Rollback returns to an earlier Git revision.', decision: 'Git is the single source of truth.', tech: ['Kubernetes', 'Argo CD', 'Helm', 'Git'], flow: ['Git', 'Argo CD', 'Cluster', 'App'], repo: gh('gitops-workflow-argocd-helm') },
  { name: 'ShopEase Microservices', objective: 'Separate commerce functions into independent APIs.', problem: 'Authentication, catalog and inventory need to evolve independently.', text: 'FastAPI services with JWT authentication, MySQL, SQLAlchemy, Alembic migrations and Docker Compose.', decision: 'A separate database for each service.', tech: ['Python', 'FastAPI', 'MySQL', 'Docker', 'JWT', 'SQLAlchemy', 'Alembic'], flow: ['Client', 'Auth', 'Catalog', 'MySQL'], repo: gh('shopease-product-catalog-service') },
]
export const experience = [
  { role: 'AWS DevOps Intern', org: 'Palle Technologies, Bengaluru', when: 'May 2025 – October 2025', stack: 'AWS · CloudWatch · Terraform · Jenkins · Docker · Linux', duties: ['Provisioned and supported AWS infrastructure including EC2, S3, IAM and VPC.', 'Monitored infrastructure using AWS CloudWatch.', 'Automated infrastructure provisioning with Terraform.', 'Built Jenkins CI/CD pipelines.', 'Integrated Docker image builds into pipelines.', 'Containerized applications and deployed them on Linux servers.'] },
  { role: 'NextGen Telco & Cloud Associate', org: 'Telco Learn, Bengaluru', when: 'November 2025 – January 2026', stack: 'Linux · Docker · Kubernetes · Wireshark · Cisco Packet Tracer', duties: ['Practiced Linux, Docker and Kubernetes in telco cloud environments.', 'Studied SDN, NFV, 5G architecture and cloud-native networking.', 'Worked with IP networking, VLANs and routing.', 'Analyzed network traffic using Wireshark and Cisco Packet Tracer.', 'Explored infrastructure and virtualization concepts.'] },
]
export const certifications = [ // add link: a verification URL
  { name: 'AWS Certified Solutions Architect – Associate', issuer: 'Amazon Web Services', date: 'March 2026', link: '' },
  { name: 'AWS Academy Cloud Foundations', issuer: 'AWS Academy', date: '', link: '' },
  { name: 'Aviatrix Multicloud Network Associate', issuer: 'Aviatrix', date: '', link: '' },
  { name: 'NPTEL Industry 4.0 and IIoT', issuer: 'NPTEL', date: '', link: '' },
]
