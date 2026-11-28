/**
 * Case studies. Every figure here comes from the work history in resume-data.tsx.
 * Expand `approach`/`outcome` with your own detail (numbers, trade-offs, diagrams) — that is
 * what makes these pages convincing.
 */
export interface CaseStudy {
	slug: string
	title: string
	client: string
	role: string
	period: string
	summary: string
	stats: { value: string; label: string }[]
	problem: string
	approach: { title: string; body: string }[]
	/** Simple before → after architecture, rendered as two columns of nodes. */
	diagram: { before: string[]; after: string[]; caption: string }
	outcome: string[]
	stack: string[]
	repo?: { label: string; href: string }
}

export const CASE_STUDIES: CaseStudy[] = [
	{
		slug: 'ecs-to-eks-migration',
		title: 'Moving 200+ services from ECS to EKS',
		client: 'Cars24',
		role: 'Lead DevOps Engineer · Opstree Solutions',
		period: '2021 — Present',
		summary:
			'Migrated more than 200 production services from AWS ECS to EKS and replaced Datadog with a self-run SigNoz stack, saving about $20,000 a month.',
		stats: [
			{ value: '200+', label: 'services migrated' },
			{ value: '~$20k', label: 'saved per month' }
		],
		problem:
			'More than 200 production services ran on ECS, with observability on Datadog. The platform worked, but the monitoring bill was large and the services were tied to ECS-specific tooling.',
		approach: [
			{ title: 'Move workloads to EKS', body: 'Migrated the production services from ECS onto Amazon EKS, so every team deploys onto one Kubernetes platform.' },
			{ title: 'Own the observability stack', body: 'Replaced Datadog with a custom SigNoz-based stack, keeping traces, metrics and logs while removing the per-host licence cost.' },
			{ title: 'Scale the cluster intelligently', body: 'Adopted Karpenter for node autoscaling on EKS, and built a Cloud Map controller so services can still discover each other across the migration.' }
		],
		diagram: {
			before: ['200+ services', 'AWS ECS', 'Datadog'],
			after: ['200+ services', 'Amazon EKS + Karpenter', 'SigNoz'],
			caption: 'Same services and the same visibility, on a platform we run ourselves.'
		},
		outcome: ['About $20,000 saved every month.', 'One Kubernetes platform instead of ECS-specific tooling.', 'Observability retained through SigNoz.'],
		stack: ['AWS ECS', 'Amazon EKS', 'Karpenter', 'SigNoz', 'Datadog', 'Cloud Map'],
		repo: { label: 'EKS Cloud Map controller', href: 'https://github.com/kioskOG/EKS-cloudmap-controller' }
	},
	{
		slug: 'multi-account-terraform',
		title: '50+ AWS accounts, one Terraform workflow',
		client: 'Swiggy',
		role: 'Lead DevOps Engineer · Opstree Solutions',
		period: '2021 — Present',
		summary: 'Managed 50+ AWS accounts with Terraform and kept the platform at 99.9% uptime through national traffic peaks such as Diwali and New Year.',
		stats: [
			{ value: '50+', label: 'AWS accounts' },
			{ value: '99.9%', label: 'uptime at peak' }
		],
		problem:
			'A large fleet of AWS accounts needed to stay consistent, and the platform had to hold up during the highest-traffic days of the year.',
		approach: [
			{ title: 'Everything as code', body: 'Managed the accounts through Terraform, so changes are reviewed, repeatable and auditable instead of made by hand in a console.' },
			{ title: 'Prepare for the peak', body: 'Treated events like Diwali and New Year as planned load, not surprises, and held the platform to a 99.9% uptime target.' }
		],
		diagram: {
			before: ['Many accounts', 'Manual, per-account changes'],
			after: ['50+ AWS accounts', 'Terraform modules', 'Reviewed changes'],
			caption: 'One repeatable workflow across every account.'
		},
		outcome: ['50+ accounts managed under Terraform.', '99.9% uptime during national high-traffic events.'],
		stack: ['Terraform', 'AWS Organizations', 'Multi-account AWS']
	},
	{
		slug: 'secure-access-platform',
		title: 'Secure access without shared credentials',
		client: 'Nomupay',
		role: 'Lead DevOps Engineer · Opstree Solutions',
		period: '2021 — Present',
		summary:
			'Built the security and access layer for a fintech client: SIEM/XDR on Wazuh, temporary AWS access with audit logs, and an SFTP UI that removed credential sharing.',
		stats: [
			{ value: 'SIEM', label: 'Wazuh + XDR' },
			{ value: '0', label: 'SFTP credentials handed to developers' }
		],
		problem:
			'Developers needed access to AWS resources and SFTP, but handing out standing credentials is exactly what a security team wants to avoid. The client also needed threat detection.',
		approach: [
			{ title: 'Detect', body: 'Engineered a SIEM and XDR solution on Wazuh for security monitoring and threat detection.' },
			{ title: 'Grant access temporarily', body: 'Designed and deployed an AWS “Elevator” tool that gives users the access they need for a limited time, with proper logs.' },
			{ title: 'Remove shared secrets', body: 'Built a secure SFTP UI so developers never receive or manage SFTP credentials directly.' },
			{ title: 'Harden the platform', body: 'Designed the multi-account AWS structure with Terragrunt and migrated EKS networking to Cilium/Hubble for better performance and visibility.' }
		],
		diagram: {
			before: ['Standing credentials', 'Credentials shared with developers'],
			after: ['Temporary, logged access', 'SFTP through a UI', 'Wazuh SIEM / XDR'],
			caption: 'Access is granted on demand, logged, and watched.'
		},
		outcome: ['Time-limited AWS access with an audit trail.', 'No SFTP credentials distributed to developers.', 'Centralised threat detection with Wazuh.'],
		stack: ['Wazuh', 'Terragrunt', 'AWS', 'Cilium', 'Hubble', 'Amazon EKS']
	},
	{
		slug: 'cloudmap-controller',
		title: 'A Kubernetes controller for AWS Cloud Map',
		client: 'Open source',
		role: 'Author',
		period: 'Personal project',
		summary: 'A custom controller that syncs headless Kubernetes Services to AWS Cloud Map and Route 53, with TTLs and audit logs.',
		stats: [{ value: 'EKS', label: 'Services → Cloud Map' }],
		problem:
			'Workloads split between ECS and Kubernetes need to find each other. Headless Services are not visible to Cloud Map out of the box.',
		approach: [
			{ title: 'Watch Services', body: 'The controller watches headless Services in the cluster.' },
			{ title: 'Register in Cloud Map', body: 'It syncs them into AWS Cloud Map and Route 53, applying TTLs.' },
			{ title: 'Keep a record', body: 'Every change is written to an audit log.' }
		],
		diagram: {
			before: ['Headless Service', 'Invisible outside the cluster'],
			after: ['Headless Service', 'Controller', 'Cloud Map / Route 53'],
			caption: 'The cluster’s services become discoverable from AWS.'
		},
		outcome: ['Service discovery between EKS and ECS workloads.', 'TTLs and audit logs on every record.'],
		stack: ['Kubernetes', 'AWS Cloud Map', 'Route 53', 'EKS', 'ECS'],
		repo: { label: 'github.com/kioskOG/EKS-cloudmap-controller', href: 'https://github.com/kioskOG/EKS-cloudmap-controller' }
	}
]

export const getCaseStudy = (slug: string) => CASE_STUDIES.find((c) => c.slug === slug)
