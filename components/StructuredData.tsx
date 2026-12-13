import React from 'react';
import { projects } from '@/data/projects';

export default function StructuredData() {
  const connectedGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': 'https://ansh-gandhi.vercel.app/#profilepage',
        url: 'https://ansh-gandhi.vercel.app',
        name: 'Ansh Gandhi — Official Digital Identity Platform',
        description:
          'Official digital identity platform and profile of Ansh Gandhi — Founder of flomera.in (old name: Polyglot) and Workivo, Technology Builder, and Independent Researcher.',
        isPartOf: {
          '@id': 'https://ansh-gandhi.vercel.app/#website'
        },
        mainEntity: {
          '@id': 'https://ansh-gandhi.vercel.app/#person'
        }
      },
      {
        '@type': 'WebSite',
        '@id': 'https://ansh-gandhi.vercel.app/#website',
        url: 'https://ansh-gandhi.vercel.app',
        name: 'Ansh Gandhi Official Website',
        alternateName: 'Ansh Gandhi Digital Identity',
        description:
          'Official personal digital identity platform and live project directory of Ansh Gandhi — Founder, Technology Builder, and Independent Researcher.',
        publisher: {
          '@id': 'https://ansh-gandhi.vercel.app/#person'
        }
      },
      {
        '@type': 'Person',
        '@id': 'https://ansh-gandhi.vercel.app/#person',
        name: 'Ansh Gandhi',
        alternateName: ['Ansh A Gandhi', 'Ansh A. Gandhi', 'Ansh Ankitbhai Gandhi'],
        url: 'https://ansh-gandhi.vercel.app',
        image: 'https://ansh-gandhi.vercel.app/images/ansh-gandhi.jpg',
        jobTitle: ['Founder', 'Technology Builder', 'Independent Researcher'],
        affiliation: {
          '@type': 'CollegeOrUniversity',
          name: 'Newton School of Technology, S-VYASA University'
        },
        description:
          'Ansh Gandhi is an entrepreneur, B.Tech CSE (AI & ML) student, founder of flomera.in (old name: Polyglot) and Workivo, and independent researcher exploring applied AI, software supply-chain security, accessible mobility, and higher-dimensional spacetime.',
        sameAs: [
          'https://www.linkedin.com/in/ansh-a-gandhi-76257b420/',
          'https://www.instagram.com/anshhgandhii_/',
          'https://github.com/anshgandhi68-sys',
          'https://polyglot-one-mauve.vercel.app',
          'https://workivo.in',
          'https://www.evalipie.in'
        ],
        knowsAbout: [
          'Entrepreneurship',
          'Real-Time Multilingual WebRTC & Speech AI',
          'Software Architecture',
          'Artificial Intelligence',
          'Model Context Protocol (MCP)',
          'Software Supply Chain Security',
          'Autonomous Agents',
          'Accessible Pedestrian Routing',
          'CleanTech Microgrids',
          'Competitive Chess Strategy',
          'Theoretical Physics',
          'Higher Dimensions'
        ]
      },
      {
        '@type': 'Organization',
        '@id': 'https://polyglot-one-mauve.vercel.app/#organization',
        name: 'flomera.in',
        alternateName: 'Polyglot',
        url: 'https://polyglot-one-mauve.vercel.app',
        description:
          'Real-time full-duplex multilingual voice and video calling platform with live speech translation and captions.',
        founder: {
          '@id': 'https://ansh-gandhi.vercel.app/#person'
        }
      },
      {
        '@type': 'Organization',
        '@id': 'https://workivo.in/#organization',
        name: 'Workivo',
        url: 'https://workivo.in',
        description: 'A home-services marketplace connecting customers with verified service professionals.',
        founder: {
          '@id': 'https://ansh-gandhi.vercel.app/#person'
        }
      },
      {
        '@type': 'ItemList',
        '@id': 'https://ansh-gandhi.vercel.app/#projects',
        name: 'Projects & Live Platforms by Ansh Gandhi',
        itemListElement: projects.map((proj, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'SoftwareApplication',
            name: proj.title,
            applicationCategory: proj.category,
            ...(proj.websiteUrl ? { url: proj.websiteUrl } : {}),
            description: proj.description
          }
        }))
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://ansh-gandhi.vercel.app/#faq',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Who is Ansh Gandhi?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Ansh Gandhi (also known as Ansh A Gandhi) is a B.Tech CSE (AI & ML) student at Newton School of Technology, S-VYASA University, entrepreneur, technology builder, and independent researcher. He is the founder of flomera.in (old name: Polyglot, polyglot-one-mauve.vercel.app) and Workivo (workivo.in).'
            }
          },
          {
            '@type': 'Question',
            name: 'What projects and websites has Ansh Gandhi built?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Ansh Gandhi has built and deployed flomera.in (old name: Polyglot), Workivo, Evalipie.in, Evalipie Market, PATH (Journey Continuity Engine), Supply Chain Sentinel 2.0, CIVORA (Engineering MCP Server), GridGuard, TraceZero, LLM Playground, Workivo UPI Gateway, and Digital Detective Systems Labs.'
            }
          }
        ]
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(connectedGraph) }}
    />
  );
}
