'use client'

import { useState } from 'react'
import { Reveal } from '@/components/reveal'

interface SkillsCategorizedProps {
	skills: string[]
}

const skillCategories: Record<string, string[]> = {
	'Cloud Platforms': ['AWS', 'GCP', 'OCI', 'Azure'],
	'AWS': ['S3', 'Route 53', 'EC2', 'VPC', 'EKS', 'ECR', 'CloudFormation', 'SSO', 'SES', 'SNS', 'SQS', 'Opensearch', 'Elasticache', 'cloudwatch', 'ALB', 'NLB', 'Autoscaling', 'Cloudfront', 'ApiGateway', 'Athena', 'AWS Organisation', 'AWS Batch', 'CloudTrail', 'ECS', 'CloudMap', 'Lambda', 'EventBridge', 'Amazon QuickSight', 'RAM', 'IAM', 'SSM', 'WAF', 'Amazon Secrets Manager', 'RDS', 'DynamoDB', 'Dax', 'Sagemaker AI', 'Bedrock', 'Cloudwatch', 'Glue', 'Backup', 'Billing and Cost Management', 'Certificate Manager', 'Code Commit', 'CodeBuild', 'EFS', 'EMR', 'kinesis', 'Firewall Manager', 'Managed Apache Airflow', 'Service Quotas', 'AWS Transfer Family', 'AWS SSM', 'Security Hub'],
	'GCP': ['Google Compute', 'Google Storage', 'Google GKE', 'Google VCN', 'Google Buckets', 'Google Identity & Access Management', 'Google PostgreSQL', 'Google Cloud Functions', 'Google Cloud Run', 'Google Artifact Registry', 'Google Secret Store'],
	"Azure": ["VCN", "AKS", "VMSS", "Storage", "Identity & Access Management", "Entra ID", "Azure AD", "Azure LoadBalancer", "Azure Container Registry", "Azure Functions", "Azure Virtual Machines", "Azure DNS Zone", "Azure Container Instances", "Azure SQL Database", "Azure Table Storage", "Azure Data Factory", "Azure Key Vault"],
	'OCI': ['Oracle VCN', 'Oracle compute', 'Oracle Storage', 'Oracle OKE', 'Oracle Container Registry', 'Oracle Api Gateway', 'Oracle LoadBalancers', 'Oracle Heatwave Mysql', 'Oracle Redis', 'Oracle Postgres', 'Oracle Pub/Sub', 'Oracle Function'],
	'Container & Orchestration': ['Kubernetes', 'Docker', 'EKS', 'GKE', "AKS", 'OKE', 'Helm'],
	'Infrastructure as Code': ['Terraform', 'Ansible', 'Crossplane', 'CloudFormation'],
	'CI/CD Tools': ['Jenkins', 'GitHub Actions', 'GitLab', 'GitOps', "ARGO CD"],
	'Observability': ['Prometheus', 'Grafana', 'Loki', 'Tempo', 'Mimir', 'Pyroscope', 'ELK Stack', 'Apache Heartzbeat', 'OpenObserv', 'Signoz'],
	'Operating Systems': ['Linux', 'Ubuntu', 'CentOS', 'Redhat', 'Windows', 'MacOS'],
	'Scripting & Languages': ['Python', 'Bash', 'Shell Scripting', 'YAML'],
	'Version Control': ['Git', 'GitHub', 'GitLab'],
	'Content Management System (CMS)': ['Adobe Experience Manager'],
	'VPN': ['OpenVPN', 'Netbird'],
	"SIEM": ["Wazuh", "Coralogix"],
	'Web Servers': ['NGINX', 'Apache webserver'],
	'Other Tools': ['Jira', 'Confluence', 'VS Code', "Cursor", "Claude", "Google AntiGravity", 'keycloak', 'Tyk API Gateway', 'Kafka ui', 'Metabase', 'KEDA', 'HPA', 'ISTIO Service Mesh', 'Node local dns', 'Linkerd', 'Caddy', 'Traefik', 'Authentik', 'Zitadel', 'Knative', 'Kro', 'Cillium', 'Velero', 'Cert-Manager', 'ExternalDNS', 'Karpenter', 'External Secret', 'kubernetes-reflector', 'Apicurio', 'Helmfile', 'Minio', 'RustDesk', 'Selenium', 'Atlasian'],
	'Soft Skills': [
		'Agile Methodologies',
		'Collaboration',
		'Problem Solving',
		'Communication',
		'Teamwork',
		'Adaptability',
		'Open Source',
		'Community Engagement',
		'Continuous Learning'
	],
	"MLOps & ML Platforms": [
		"MLOps ML lifecycle automation (AWS Sagemaker AI)",
		"Data versioning & pipelines (DVC, DagsHub)",
		"Experiment tracking & model registry (MLFlow, DagsHub)",
		"ML frameworks (scikit-learn, Pandas, NumPy)",
		"ML Pipeline",
		"ML deployment (KServe, Kubernetes)",
		"ML observability (Grafana, Prometheus, Signoz)",
	],
	"Learned AI Infra Technologies": ["NCA-AIIO", "NVIDIA NIM", "GPU Architectures (L40S, A100, H100, H200, GH200, Blackwell), NVLink, NVSwitch", "InfiniBand", "RDMA", "NVIDIA BlueField DPUs", "CUDA", "cuDNN", "NCCL", "TensorRT", "NVIDIA Triton Inference Server"]
}

const PREVIEW = 12

function Group({ title, items, wide, index }: { title: string; items: string[]; wide?: boolean; index: number }) {
	const [open, setOpen] = useState(false)
	const shown = open ? items : items.slice(0, PREVIEW)
	const hidden = items.length - shown.length
	return (
		<Reveal delay={(index % 3) * 70} className={wide ? 'md:col-span-2' : ''}>
			<div className='glass h-full p-6 [--glass-r:1.5rem]'>
				<div className='mb-5 flex items-baseline justify-between gap-3'>
					<h3 className='text-[15px] font-medium tracking-tight'>{title}</h3>
					<span className='font-mono text-[11px] tabular-nums text-muted-foreground'>{String(items.length).padStart(2, '0')}</span>
				</div>
				<div className='flex flex-wrap gap-1.5'>
					{shown.map((skill) => (
						<span
							key={skill}
							className='rounded-full bg-foreground/[0.05] px-3 py-1.5 text-xs text-foreground/80 ring-1 ring-inset ring-foreground/10 transition-colors hover:bg-primary/15 hover:text-foreground hover:ring-primary/40'
						>
							{skill}
						</span>
					))}
					{(hidden > 0 || open) && items.length > PREVIEW && (
						<button
							onClick={() => setOpen(!open)}
							className='rounded-full px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10'
						>
							{open ? 'Show less' : `+${hidden} more`}
						</button>
					)}
				</div>
			</div>
		</Reveal>
	)
}

const CORE = [
	'Kubernetes', 'EKS', 'Terraform', 'AWS', 'GCP', 'Docker', 'Helm', 'Ansible', 'GitOps', 'GitHub Actions',
	'Prometheus', 'Grafana', 'Loki', 'Tempo', 'Mimir', 'Signoz', 'Python', 'Linux', 'ISTIO Service Mesh', 'Karpenter'
]

export function SkillsCategorized({ skills }: SkillsCategorizedProps) {
	const [all, setAll] = useState(false)
	const core = CORE.map((c) => skills.find((s) => s.toLowerCase() === c.toLowerCase())).filter(Boolean) as string[]

	const categorized: Record<string, string[]> = {}
	const uncategorized: string[] = []

	skills.forEach((skill) => {
		const lower = skill.toLowerCase()
		const entries = Object.entries(skillCategories)
		const hit =
			entries.find(([, list]) => list.some((c) => c.toLowerCase() === lower)) ??
			entries.find(([, list]) => list.some((c) => lower.includes(c.toLowerCase()) || c.toLowerCase().includes(lower)))
		if (hit) (categorized[hit[0]] ||= []).push(skill)
		else uncategorized.push(skill)
	})

	const groups = Object.entries(categorized)
	if (uncategorized.length) groups.push(['Other', uncategorized])

	return (
		<div>
			<Reveal>
				<div className='glass p-7 sm:p-10'>
					<p className='eyebrow mb-6'>Daily drivers</p>
					<ul className='flex flex-wrap gap-x-2 gap-y-3'>
						{core.map((s) => (
							<li
								key={s}
								className='rounded-full px-5 py-2.5 font-display text-2xl leading-none ring-1 ring-inset ring-foreground/15 transition-all hover:bg-primary hover:text-primary-foreground hover:ring-primary sm:text-3xl'
							>
								{s}
							</li>
						))}
					</ul>
				</div>
			</Reveal>

			<div className='mt-6 flex justify-center'>
				<button
					onClick={() => setAll(!all)}
					aria-expanded={all}
					className='glass glass-pill glass-lift px-6 py-3 text-sm font-medium hover:text-primary'
				>
					{all ? 'Hide the full inventory' : `Browse all ${skills.length} tools`}
				</button>
			</div>

			{all && (
				<div className='mt-6 grid gap-3 md:grid-cols-2'>
					{groups.map(([title, items], i) => (
						<Group key={title} title={title} items={items} index={i} wide={items.length > 24} />
					))}
				</div>
			)}
		</div>
	)
}
