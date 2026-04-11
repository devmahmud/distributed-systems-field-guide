import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';
import clsx from 'clsx';
import type { ReactNode } from 'react';

import styles from './index.module.css';

const systems = [
  {
    name: 'Dynamo',
    description: 'Key-value store. AP system. Always writeable.',
    tags: ['Amazon', 'Peer-to-peer', 'Eventual consistency'],
    link: '/docs/dynamo/dynamo-introduction',
  },
  {
    name: 'Cassandra',
    description: 'Wide-column NoSQL. Dynamo architecture + BigTable data model.',
    tags: ['Facebook/Apache', 'Peer-to-peer', 'Tunable consistency'],
    link: '/docs/cassandra/cassandra-introduction',
  },
  {
    name: 'BigTable',
    description: 'Wide-column store. Strong consistency on GFS + Chubby.',
    tags: ['Google', 'Leader-based', 'CP system'],
    link: '/docs/bigtable/bigtable-introduction',
  },
  {
    name: 'Kafka',
    description: 'Distributed commit log. Millions of messages per second.',
    tags: ['LinkedIn/Apache', 'Leader-based', 'Streaming'],
    link: '/docs/kafka/kafka-introduction',
  },
  {
    name: 'GFS',
    description: 'Distributed file system. Optimized for large sequential I/O.',
    tags: ['Google', 'Single master', 'Append-heavy'],
    link: '/docs/gfs/google-file-system-introduction',
  },
  {
    name: 'HDFS',
    description: 'Open-source GFS. The backbone of Hadoop ecosystem.',
    tags: ['Apache', 'NameNode + DataNodes', 'Batch processing'],
    link: '/docs/hdfs/hadoop-distributed-file-system-introduction',
  },
  {
    name: 'Chubby',
    description: 'Distributed lock service. Paxos behind a simple API.',
    tags: ['Google', 'CP system', 'Coordination'],
    link: '/docs/chubby/chubby-introduction',
  },
];

const patternGroups = [
  {
    label: 'Data distribution',
    patterns: [
      { name: 'Consistent Hashing', link: '/docs/system-design-patterns/83-2-consistent-hashing' },
      { name: 'Quorum', link: '/docs/system-design-patterns/84-3-quorum' },
    ],
  },
  {
    label: 'Replication & leadership',
    patterns: [
      { name: 'Leader and Follower', link: '/docs/system-design-patterns/85-4-leader-and-follower' },
      { name: 'High-Water Mark', link: '/docs/system-design-patterns/88-7-high-water-mark' },
    ],
  },
  {
    label: 'Durability',
    patterns: [
      { name: 'Write-ahead Log', link: '/docs/system-design-patterns/86-5-write-ahead-log' },
      { name: 'Segmented Log', link: '/docs/system-design-patterns/87-6-segmented-log' },
      { name: 'Checksum', link: '/docs/system-design-patterns/95-14-checksum' },
    ],
  },
  {
    label: 'Failure detection',
    patterns: [
      { name: 'Heartbeat', link: '/docs/system-design-patterns/90-9-heartbeat' },
      { name: 'Gossip Protocol', link: '/docs/system-design-patterns/91-10-gossip-protocol' },
      { name: 'Phi Accrual', link: '/docs/system-design-patterns/92-11-phi-accrual-failure-detection' },
    ],
  },
  {
    label: 'Consistency & conflicts',
    patterns: [
      { name: 'Vector Clocks', link: '/docs/system-design-patterns/96-15-vector-clocks' },
      { name: 'CAP Theorem', link: '/docs/system-design-patterns/97-16-cap-theorem' },
      { name: 'PACELC', link: '/docs/system-design-patterns/98-17-pacelc-theorem' },
    ],
  },
  {
    label: 'Anti-entropy & repair',
    patterns: [
      { name: 'Hinted Handoff', link: '/docs/system-design-patterns/99-18-hinted-handoff' },
      { name: 'Read Repair', link: '/docs/system-design-patterns/100-19-read-repair' },
      { name: 'Merkle Trees', link: '/docs/system-design-patterns/101-20-merkle-trees' },
    ],
  },
  {
    label: 'Safety & coordination',
    patterns: [
      { name: 'Lease', link: '/docs/system-design-patterns/89-8-lease' },
      { name: 'Split-brain', link: '/docs/system-design-patterns/93-12-split-brain' },
      { name: 'Fencing', link: '/docs/system-design-patterns/94-13-fencing' },
      { name: 'Bloom Filters', link: '/docs/system-design-patterns/82-1-bloom-filters' },
    ],
  },
];

function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className={styles.heroTitle}>
          {siteConfig.title}
        </Heading>
        <p className={styles.heroSubtitle}>
          Learn how the systems that power the internet actually work. Dynamo,
          Cassandra, Kafka, BigTable, GFS, HDFS, and Chubby — dissected,
          compared, and connected through 20 reusable design patterns.
        </p>
        <div className={styles.heroCtas}>
          <Link
            className="button button--primary button--lg"
            to="/docs/intro/what-is-this-course-about"
          >
            Start the course
          </Link>
          <Link
            className="button button--outline button--lg"
            to="/docs/intro/systems-at-a-glance"
          >
            Systems at a glance
          </Link>
        </div>
      </div>
    </header>
  );
}

function SystemCard({ name, description, tags, link }: (typeof systems)[0]) {
  return (
    <Link to={link} className={styles.systemCard}>
      <h3>{name}</h3>
      <p>{description}</p>
      <div className={styles.tags}>
        {tags.map((tag) => (
          <span key={tag} className={styles.tag}>
            {tag}
          </span>
        ))}
      </div>
    </Link>
  );
}

function PatternSection() {
  return (
    <section className={clsx('container', styles.section)}>
      <h2>20 design patterns</h2>
      <p className={styles.sectionSubtitle}>
        The building blocks that appear in every distributed system. Learn the
        pattern once, recognize it everywhere.
      </p>
      <div className={styles.patternGrid}>
        {patternGroups.map((group) => (
          <div key={group.label} className={styles.patternGroup}>
            <h4>{group.label}</h4>
            <ul>
              {group.patterns.map((p) => (
                <li key={p.name}>
                  <Link to={p.link}>{p.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className={styles.sectionCta}>
        <Link to="/docs/system-design-patterns/introduction-system-design-patterns">
          View all patterns →
        </Link>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="Distributed Systems Field Guide"
      description="Master distributed systems through real-world case studies (Dynamo, Cassandra, Kafka, BigTable, GFS, HDFS, Chubby) and 20 reusable design patterns."
    >
      <HomepageHeader />
      <main>
        <section className={clsx('container', styles.section)}>
          <h2>7 systems, dissected</h2>
          <p className={styles.sectionSubtitle}>
            Each system is a case study in different trade-offs. Understand one
            deeply, and every other system starts to feel familiar.
          </p>
          <div className={styles.systemGrid}>
            {systems.map((s) => (
              <SystemCard key={s.name} {...s} />
            ))}
          </div>
        </section>

        <PatternSection />

        <section className={clsx('container', styles.section, styles.whySection)}>
          <h2>Built for interviews and deep understanding</h2>
          <div className={styles.featureGrid}>
            <div className={styles.feature}>
              <h3>Interview angles</h3>
              <p>
                Every chapter includes practical advice for system design
                interviews — what to mention, what trade-offs to discuss, and
                how to connect concepts.
              </p>
            </div>
            <div className={styles.feature}>
              <h3>Cross-referenced</h3>
              <p>
                Systems link to the patterns they use. Patterns link back to the
                systems that implement them. The connections are where the real
                learning happens.
              </p>
            </div>
            <div className={styles.feature}>
              <h3>Quick reference</h3>
              <p>
                Every summary page has a quick reference card, a pattern linkage
                table, and links to the original papers. Useful during prep and
                on the job.
              </p>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
