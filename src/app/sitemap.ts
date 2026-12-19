import { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/api';
import { EVIDENCE_QA_LIST } from '@/data/evidenceQa';
import { CLINICAL_VIDEO_ARTICLES } from '@/data/videoArchive';

const SITE_LAST_MODIFIED = new Date('2026-12-19T18:10:00+09:00');

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://whitestyle.com';

  // 핵심 정적 라우트 (우선순위 최고)
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/clinic-facts`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/whitebook/implant-survival-20yr`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.98,
    },
    {
      url: `${baseUrl}/whitebook/ja/implant-survival-20yr`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.98,
    },
    {
      url: `${baseUrl}/whitebook/tooth-mortality-atlas`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.96,
    },
    {
      url: `${baseUrl}/whitebook/ja/tooth-mortality-atlas`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.96,
    },
    {
      url: `${baseUrl}/compare`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/qa`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    ...EVIDENCE_QA_LIST.map((item) => ({
      url: `${baseUrl}/qa/${item.slug}`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    })),
    {
      url: `${baseUrl}/glossary`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/warranty`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/board/notice`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/treatments`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/treatments/reoperation`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/treatments/implant`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/treatments/implant/reoperation`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/treatments/implant/bone-graft`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/treatments/implant/edentulous`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/treatments/implant/insurance`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/treatments/general/scaling`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/board/notice/1905`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/board/notice/1906`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/board/notice/1907`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/board/notice/1908`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/board/notice/1909`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/board/notice/1910`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/events/suneung`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.98,
    },
    {
      url: `${baseUrl}/board/notice/1912`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.96,
    },
    {
      url: `${baseUrl}/board/notice/1911`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/board/notice/1913`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.96,
    },
    {
      url: `${baseUrl}/board/notice/1914`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.96,
    },
    {
      url: `${baseUrl}/board/notice/1915`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.98,
    },
    {
      url: `${baseUrl}/board/notice/1916`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.98,
    },
    {
      url: `${baseUrl}/board/notice/1917`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.98,
    },
    {
      url: `${baseUrl}/board/notice/1918`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1919`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1920`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1921`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1922`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1923`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1924`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1925`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1926`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1927`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1928`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1929`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1930`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1931`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1932`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1933`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1934`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1935`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1936`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1937`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1938`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1939`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1940`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1941`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1942`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1943`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1944`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1945`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1946`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1947`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1948`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1949`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1950`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1951`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1952`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1953`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1954`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1955`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1956`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1957`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1958`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1959`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1960`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1961`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1962`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1963`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1964`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1965`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1966`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1967`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1968`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1969`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1970`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1971`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1972`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1973`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1974`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1975`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1976`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1977`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1978`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1979`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/1980`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/board/notice/32600`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/board/notice/32601`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/board/notice/32602`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/board/notice/32603`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/board/notice/32604`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/board/notice/32605`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/treatments/orthodontics`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/treatments/orthodontics/recorrection`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/treatments/orthodontics/types`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/treatments/aesthetic`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/treatments/aesthetic/zeroshell`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/treatments/aesthetic/compare`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/treatments/aesthetic/safety`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/treatments/aesthetic/retreatment`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/treatments/aesthetic/shade-lab`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/treatments/aesthetic/easy-white`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/video`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    ...CLINICAL_VIDEO_ARTICLES.map((item) => ({
      url: `${baseUrl}/video/${item.slug}`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    })),
    {
      url: `${baseUrl}/treatments/general`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...['endo', 'wisdom-tooth', 'caries'].map((slug) => ({
      url: `${baseUrl}/treatments/general/${slug}`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    {
      url: `${baseUrl}/about`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about/greeting`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about/doctors`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/about/tour`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/about/location`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/consult`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/price`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/whitebook`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/whitebook/ja`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/en`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/awards`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/career`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/press`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/ja`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/ja/whitening`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/ja/laminate`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/ja/orthodontics`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/ja/implant`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/ja/konest`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/ai-pet`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/ai-pet/lounge`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/ai-pet/download.html`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/ai-pet/privacy.html`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];

  // 공지사항 · 임상칼럼 동적 매핑 (구형 mir_code 중복 static_page 제외)
  const staticUrls = new Set(staticRoutes.map((r) => r.url));
  let dynamicRoutes: MetadataRoute.Sitemap = [];
  try {
    const posts = getAllPosts().filter((p) => p.type === 'board_notice');
    dynamicRoutes = posts
      .slice(0, 300)
      .map((p) => {
        const filename = p.local_path.split('/').pop() ?? '';
        const fileId = filename.split('_')[0];
        const urlPath = `/board/notice/${fileId}`;

        return {
          url: `${baseUrl}${urlPath}`,
          lastModified: p.scraped_at ? new Date(p.scraped_at) : SITE_LAST_MODIFIED,
          changeFrequency: 'monthly' as const,
          priority: 0.7,
        };
      })
      .filter((r) => !staticUrls.has(r.url));
  } catch (err) {
    console.error('sitemap generation error:', err);
  }

  return [...staticRoutes, ...dynamicRoutes];
}
