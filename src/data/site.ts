export const profile = {
	name: 'Diana Pinto',
	givenName: 'Diana',
	familyName: 'Pinto',
	username: 'soydianapinto',
	handle: '@soydianapinto',
	headline: 'Ingeniera Full-Stack & Creadora de Contenido Tech',
	jobTitle: 'Ingeniera Full-Stack y Creadora de Contenido Tech',
	/** Program name, in progress. Keep this string identical on LinkedIn and the CV. */
	doctorate: 'Doctorado en Ciencias Aplicadas y Tecnologías',
	description:
		'Conoce a Diana Pinto, ingeniera Full-Stack y creadora de contenido tech. Encuentra sus redes sociales, proyectos y formas de contacto.',
	title: 'Diana Pinto | Full-Stack Engineer & Tech Creator',
	/** Combined follower count across the social profiles. Last updated December 5, 2026. */
	followers: 63600,
};

const youtubeChannelUrl = 'https://www.youtube.com/channel/UCcCb2sTaPgF4Cq7K17p4N3A';

export const socialLinks = [
	{
		label: 'Instagram',
		src: '/icons/instagram.svg',
		href: 'https://www.instagram.com/soydianapinto/',
	},
	{
		label: 'Facebook',
		src: '/icons/facebook.svg',
		href: 'https://www.facebook.com/soydianapinto/',
	},
	{
		label: 'LinkedIn',
		src: '/linkedin.svg',
		href: 'https://www.linkedin.com/in/soydianapinto/',
	},
	{
		label: 'TikTok',
		src: '/icons/tiktok.svg',
		href: 'https://www.tiktok.com/@soydianapinto',
	},
	{
		label: 'GitHub',
		src: '/icons/github.svg',
		href: 'https://github.com/soydianapinto',
	},
	{
		label: 'X',
		src: '/icons/x.svg',
		href: 'https://x.com/soydianapinto',
	},
	{
		label: 'Threads',
		src: '/icons/threads.svg',
		href: 'https://www.threads.net/@soydianapinto',
	},
] as const;

export const outbound = {
	aws: 'https://builder.aws.com/community/@soydianapinto/',
	nextReview: 'https://github.com/soydianapinto/nextreview/',
	repository: 'https://github.com/soydianapinto/soydianapinto.github.io',
	fable: 'https://fable.co/fabler/diana-pinto-429057031651?referralID=HZVmNglGxz',
	mentoring: 'https://www.paypal.com/ncp/payment/S9PN3T8F3NJVJ/',
	support: 'https://www.paypal.com/paypalme/soydianapinto',
	facebookSubscribe: 'https://www.facebook.com/soydianapinto/subscribe',
	collaboration: 'mailto:depa.apolinar@gmail.com?subject=Colaboraci%C3%B3n%20con%20Diana%20Pinto',
	engineering: 'mailto:depa.apolinar@gmail.com?subject=Engineering',
	podcast: 'https://open.spotify.com/show/2QXHPKIP7NFGW6uR6rHVX1?si=1b0656af4c674c99',
} as const;

export const engineering = {
	path: '/engineering',
	thesis:
		'I build software where trust is the requirement: encrypted, verifiable systems and, now, systems assisted by AI. I show the work: decisions, trade-offs, failures, and evidence.',
} as const;

/** Stack already stated on the public profile. */
export const stack = ['Java', 'Spring Boot', 'React', 'AWS', 'Azure'] as const;

const spotifyPlaylistId = '3KaA1cmL17vYQbxIBZ31Se';
const spotifyPodcastId = '2QXHPKIP7NFGW6uR6rHVX1';

export const spotifyPodcast = {
	url: outbound.podcast,
	embedUrl: `https://open.spotify.com/embed/show/${spotifyPodcastId}`,
};

export const spotifyPlaylist = {
	uri: `spotify:playlist:${spotifyPlaylistId}`,
	url: `https://open.spotify.com/playlist/${spotifyPlaylistId}`,
};

export const externalLinkAttrs = {
	target: '_blank',
	rel: 'noopener noreferrer',
} as const;

type ProfileLink = {
	label: string;
	href: string;
	description?: string;
	sectionLabel?: string;
};

export const profileLinks: ProfileLink[] = [
	{
		label: 'Canal de YouTube',
		description: 'Videos y contenido tech',
		href: youtubeChannelUrl,
	},
	{
		label: 'Podcast en Spotify',
		description: 'Escucha mi podcast',
		href: outbound.podcast,
	},
	{
		label: 'Ingeniería',
		description: 'Sistemas, decisiones y evidencia',
		href: engineering.path,
	},
	{
		label: 'Colaboraciones y campañas',
		description: 'Contacto para marcas',
		href: '/collabs',
	},
	{
		label: 'Mentorías / Tutorías',
		description: 'Acompañamiento en tecnología',
		href: outbound.mentoring,
	},
	{
		sectionLabel: 'Menciones en mis videos',
		label: 'Suscríbete a mi canal de Facebook',
		href: outbound.facebookSubscribe,
	},
	{
		label: 'Gracias por tu apoyo',
		description: 'Si te gusta mi contenido, puedes invitarme un cafesito',
		href: outbound.support,
	},
];

export const projects = [
	{
		name: 'Next Review',
		description: 'Herramienta open-source para gestión de pull requests.',
		href: outbound.nextReview,
		badges: ['Browser Extension', 'Developer Tools'],
	},
	{
		name: 'Sitio personal (esta página)',
		description: 'Sitio personal construido con Astro y Tailwind CSS.',
		href: outbound.repository,
		badges: ['Astro', 'Tailwind CSS', 'GitHub Pages'],
	},
];

export function formatFollowers(total: number) {
	return `${(total / 1000).toFixed(1)}k`;
}
