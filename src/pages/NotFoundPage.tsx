import { SEO } from '../components/common/SEO';
import { LinkButton } from '../components/ui/Button';
import { SITE_CONFIG } from '../data';

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-[720px] px-5 sm:px-8 py-20 sm:py-28 text-center">
      <SEO
        title="Page Not Found"
        description={`The requested page could not be found. Browse ${SITE_CONFIG.name} services, live portfolio projects, or return home.`}
        noIndex
      />
      <p className="font-mono text-sm text-[#4169FF] dark:text-[#22D3EE]">404</p>
      <h1 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-4 text-base text-slate-600 dark:text-slate-400">
        Check the URL or head back to explore our services and portfolio.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <LinkButton to="/">Back to Home</LinkButton>
        <LinkButton to="/services" variant="secondary">Explore Services</LinkButton>
      </div>
    </div>
  );
}
