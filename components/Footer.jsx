// Night footer: brand, the six link groups from the content plan, and the ownership line.
import Link from 'next/link'
import { FooterLogo } from '@/components/Logo'
import { FOOTER, SOCIAL, BRAND, link } from '@/lib/site'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <FooterLogo />
            <p>{BRAND.summary}</p>
            {SOCIAL.length > 0 && (
              <ul className="footer-social">
                {SOCIAL.map((s) => <li key={s.label}><a href={s.href} rel="noopener noreferrer" target="_blank">{s.label}</a></li>)}
              </ul>
            )}
          </div>
          <div className="footer-cols">
            {FOOTER.map((g) => (
              <div key={g.title} className="footer-col">
                <h2>{g.title}</h2>
                <ul>{g.links.map(([label, href]) => <li key={label}><Link href={link(href)}>{label}</Link></li>)}</ul>
              </div>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} CA Mitra. An initiative by Arquette Digital. All rights reserved.</p>
          <p className="footer-legal">CA Mitra is an independent technology and professional networking initiative. It is not a Chartered Accountancy firm and is not affiliated with the Institute of Chartered Accountants of India.</p>
        </div>
      </div>
    </footer>
  )
}
