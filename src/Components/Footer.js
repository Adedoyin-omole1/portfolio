import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';

const links = [
    { icon: FaGithub, label: 'GitHub', href: 'https://github.com' },
    { icon: FaLinkedin, label: 'LinkedIn', href: 'https://linkedin.com' },
    { icon: FaTwitter, label: 'Twitter', href: 'https://twitter.com' },
    { icon: FaEnvelope, label: 'Email', href: 'mailto:mofiyinfoba81@gmail.com' },
];

export default function Footer() {
    return (
        <footer className="border-t border-white/10 py-10 px-4">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
                <p className="font-mono text-sm text-slate-500">
                    © {new Date().getFullYear()} Joshua Adedoyin Omole. All rights reserved.
                </p>
                <div className="flex gap-6">
                    {links.map(({ icon: Icon, label, href }) => (
                        <a key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary">
                            <Icon size={22} />
                        </a>
                    ))}
                </div>
            </div>
        </footer>
    );
}