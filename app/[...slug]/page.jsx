// Pages the menus link to whose full content has not been supplied yet (content/planned.js).
// Each says plainly what is available and what is planned, and stays out of search results until written.
import JsonLd from '@/components/JsonLd'
import Icon from '@/components/Icon'
import { Section, Head, Btn, Cards, PageHero, Prose, Status } from '@/components/ui'
import { ProductShot } from '@/components/art'
import { PLANNED } from '@/content/planned'
import { pageMeta, graph, webPage } from '@/lib/seo'

export const dynamicParams = false
export function generateStaticParams() {
  return Object.keys(PLANNED).map((p) => ({ slug: p.split('/').filter(Boolean) }))
}

const pathOf = async (params) => `/${(await params).slug.join('/')}/`
const cap = (s) => s.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ')
const short = (t) => (t.length > 158 ? `${t.slice(0, t.lastIndexOf(' ', 155))}…` : t)

export async function generateMetadata({ params }) {
  const path = await pathOf(params)
  const page = PLANNED[path]
  if (!page) return {}
  return pageMeta({ title: page.metaTitle || `${page.title} | CA Mitra`, description: short(page.intro[0]), path, noindex: true })
}

export default async function PlannedPage({ params }) {
  const path = await pathOf(params)
  const page = PLANNED[path]
  const name = page.crumb || cap(path.split('/').filter(Boolean).pop())
  const crumbs = [{ name: 'Home', href: '/' }, ...(page.parent ? [page.parent] : []), { name, href: path }]
  const [lead, ...more] = page.intro
  const body = more.length > 0 || page.blocks?.length > 0 || page.list
  const cols = page.cards?.length === 4 ? 4 : page.cards?.length === 2 ? 2 : 3

  return (
    <>
      <JsonLd data={graph(webPage({ path, name: page.metaTitle || page.title, description: short(lead), crumbs }))} />
      <PageHero
        crumbs={crumbs}
        eyebrow={page.eyebrow}
        title={page.title}
        lead={lead}
        actions={page.ctas?.length > 0 && page.ctas.map(([label, href], i) => <Btn key={href} href={href} variant={i ? 'outline' : 'primary'} arrow={!i}>{label}</Btn>)}
        foot={<><Status kind={page.status[1]}>{page.status[0]}</Status><span>CA Mitra · An initiative by Arquette Digital</span></>}
      />

      {body && (
        <Section>
          <div className={page.list ? 'planned-grid' : 'planned-one'}>
            <div>
              {more.length > 0 && <Prose>{more}</Prose>}
              {page.blocks?.map((b) => (
                <div key={b.title} id={b.id} className="block rv">
                  <h2 className="h3">{b.title}</h2>
                  <p>{b.text}</p>
                </div>
              ))}
            </div>
            {page.list && (
              <aside className="planned-list rv" aria-labelledby="planned-list-h">
                <h2 id="planned-list-h">{page.list.title}</h2>
                <ul>{page.list.items.map((t) => <li key={t}><Icon name="CircleCheck" size={18} />{t}</li>)}</ul>
              </aside>
            )}
          </div>
        </Section>
      )}

      {page.cards && (
        <Section tone={body ? 'mist' : 'white'}>
          <Cards items={page.cards} cols={cols} />
        </Section>
      )}

      {page.screenshot && (
        <Section tone={page.cards || body ? 'white' : 'mist'}>
          <Head center eyebrow="Working demonstration" title="See the Software in Action." lead="A working demonstration of the practice management software, shown with fictional demo data." />
          <div className="rv" style={{ maxWidth: 980, margin: '0 auto' }}><ProductShot /></div>
        </Section>
      )}
    </>
  )
}
