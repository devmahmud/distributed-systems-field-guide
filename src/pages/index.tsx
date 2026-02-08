import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';
import clsx from 'clsx';
import type { ReactNode } from 'react';

import styles from './index.module.css';

function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <Heading as="h1" className="hero__title">
              {siteConfig.title}
            </Heading>
            <p className="hero__subtitle">{siteConfig.tagline}</p>
            <div className={styles.buttons}>
              <Link
                className="button button--secondary button--lg"
                to="/docs/intro/what-is-this-course-about"
              >
                Start course
              </Link>
            </div>
          </div>
          <img
            src="/img/intro-001.webp"
            alt=""
            className={styles.heroImage}
          />
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title={siteConfig.title}
      description="Distributed systems and design patterns course. Dynamo, Cassandra, Kafka, Chubby, GFS, HDFS, BigTable and more."
    >
      <HomepageHeader />
      <main className={styles.main}>
        <section className="container padding-vert--lg">
          <h2>What you’ll learn</h2>
          <p>
            Case studies on Dynamo, Cassandra, Kafka, Chubby, GFS, HDFS, and BigTable,
            plus system design patterns: consistent hashing, quorum, leader election,
            write-ahead log, and more.
          </p>
          <Link to="/docs/intro/what-is-this-course-about">Read the intro →</Link>
        </section>
      </main>
    </Layout>
  );
}
