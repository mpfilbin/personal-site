import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import ProjectCard from '@site/src/components/ProjectCard';
import projects from '@site/src/data/projects.json';
import resume from '@site/src/data/resume.json';
import styles from './index.module.css';

const FOCUS_AREAS = [
  {
    title: 'Architecture',
    text: 'Designing extensible, well-governed systems and the decision-making processes that keep them coherent as teams grow.',
  },
  {
    title: 'Security',
    text: 'Threat modeling, secure development practices and security reviews built into how teams deliver software.',
  },
  {
    title: 'Quality Engineering',
    text: 'Test design and automation, API development and SDLC tooling that make shipping safer and faster.',
  },
  {
    title: 'Cloud & SaaS',
    text: 'Building and operating scalable SaaS platforms with TypeScript, Node.js and modern cloud technologies.',
  },
];

const FEATURED_PROJECTS = ['git-mcp', 'Obsidian Vault Manager', 'json-resume-editor'];

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  const headshot = useBaseUrl('/img/headshots/headshot_400.webp');
  const {name, label, email, profiles} = resume.basics;
  const linkedIn = profiles?.find(p => p.network === 'LinkedIn')?.url;
  const featured = FEATURED_PROJECTS
    .map(n => projects.find(p => p.name === n))
    .filter((p): p is (typeof projects)[number] => !!p);

  return (
    <Layout
      title={`${label}, software architecture & security`}
      description={`${name} is a ${label} building scalable SaaS platforms, with a focus on architecture, security and engineering quality.`}>
      <header className={styles.hero}>
        <div className="container">
          <div className={styles.heroInner}>
            <img className={styles.headshot} src={headshot} alt={`Headshot of ${name}`} width={200} height={200} fetchPriority="high"/>
            <div>
              <h1 className={styles.heroTitle}>{name}</h1>
              <p className={styles.heroLabel}>{label}</p>
              <p className={styles.tagline}>{siteConfig.tagline}</p>
              <div className={styles.buttons}>
                <Link className="button button--primary button--lg" to="/resume">View résumé</Link>
                <Link className="button button--secondary button--lg" href={`mailto:${email}`}>Get in touch</Link>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className={styles.section} aria-labelledby="intro-heading">
          <div className="container">
            <div className={styles.narrow}>
              <h2 id="intro-heading">Hello</h2>
              <p>
                I'm a software engineer based in Colorado. Today I work on the Workday Everywhere platform,
                where I focus on architecture, security and quality engineering while mentoring teams and
                driving technical excellence. Over the years I've worked across startups, consultancies and
                large SaaS vendors, and I enjoy turning messy, ambiguous problems into simple, maintainable systems.
              </p>
              <p>
                Learn <Link to="/about">more about me</Link>, or read my <Link to="/resume">résumé</Link>.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.sectionAlt} aria-labelledby="focus-heading">
          <div className="container">
            <h2 id="focus-heading" className={styles.centered}>What I do</h2>
            <div className={styles.grid}>
              {FOCUS_AREAS.map(area => (
                <div className="card" key={area.title}>
                  <div className="card__header"><h3>{area.title}</h3></div>
                  <div className="card__body"><p>{area.text}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="projects-heading">
          <div className="container">
            <h2 id="projects-heading" className={styles.centered}>Featured projects</h2>
            <div className={styles.grid3}>
              {featured.map(p => <ProjectCard key={p.name} {...p}/>)}
            </div>
            <p className={styles.centered}><Link to="/projects">See all projects →</Link></p>
          </div>
        </section>

        <section className={styles.sectionAlt} aria-labelledby="running-heading">
          <div className="container">
            <div className={styles.narrow}>
              <h2 id="running-heading">Beyond the code</h2>
              <p>
                When I'm not at a keyboard I'm usually running the trails and open spaces around Colorado.
                I keep a log of my <Link to="/running">favorite routes</Link>, with distances and maps, from the{' '}
                <Link to="/running/routes/golden-leaf">Golden Leaf Half Marathon</Link> to the{' '}
                <Link to="/running/routes/green-mountain">Green Mountain</Link> loops.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="contact-heading">
          <div className="container">
            <div className={styles.narrow}>
              <h2 id="contact-heading">Find me elsewhere</h2>
              <ul className={styles.links}>
                <li><a href={`mailto:${email}`}>Email</a></li>
                {linkedIn && <li><a href={linkedIn}>LinkedIn</a></li>}
                <li><a href="https://github.com/mpfilbin">GitHub</a></li>
                <li><a href="https://knowledge.filb.in">Knowledge Base</a></li>
              </ul>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
