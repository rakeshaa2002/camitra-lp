// The approved CA Mitra artwork, used as supplied (no recolouring, stretching or effects).
// Header: the bubble mark beside the wordmark. Footer: the full logo with its tagline on Night.
import Image from 'next/image'
import Link from 'next/link'

export function HeaderLogo() {
  return (
    <Link href="/" className="logo" aria-label="CA Mitra home">
      <Image src="/brand/ca-mitra-icon.png" alt="" width={44} height={43} priority />
      <span className="logo-words">
        <Image src="/brand/ca-mitra-wordmark.png" alt="CA Mitra" width={116} height={22} priority />
        <span className="logo-by">An initiative by Arquette Digital</span>
      </span>
    </Link>
  )
}

export function FooterLogo() {
  return <Image src="/brand/ca-mitra-logo-white-on-night.png" alt="CA Mitra — Connecting Expertise. Empowering Growth." width={300} height={138} className="footer-logo" />
}
