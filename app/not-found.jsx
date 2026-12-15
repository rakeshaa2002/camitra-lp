import { PageHero, Btn } from '@/components/ui'

export const metadata = { title: { absolute: 'Page not found | CA Mitra' }, robots: { index: false } }

export default function NotFound() {
  return (
    <PageHero
      center
      eyebrow="404"
      title="This page could not be found."
      lead="The page may have moved, or it may not be published yet."
      actions={<><Btn href="/">Go to the homepage</Btn><Btn href="/ca-network/firms/" variant="outline">Explore the CA Firm Directory</Btn></>}
    />
  )
}
