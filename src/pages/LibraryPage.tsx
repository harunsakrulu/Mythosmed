import { BookOpen } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { EmptyState } from '../admin/components/ui'
import { PageHero } from '../components/content/PageHero'
import { LibraryCard } from '../components/content/PublicCards'
import { Container } from '../components/ui/Section'
import { useLive } from '../hooks/useLive'
import { listPublished } from '../services/api'
import type { LibraryKind } from '../types/content'

const order: LibraryKind[] = ['audio', 'story', 'ebook', 'document']

export default function LibraryPage() {
  const { t } = useTranslation()
  const { data: items } = useLive(() => listPublished({ type: 'library' }), ['items'])
  return (
    <>
      <PageHero icon={BookOpen} title={t('nav.library')} intro={t('pages.library.intro')} />
      <section className="py-14">
        <Container className="space-y-14">
          {items && items.length === 0 && <EmptyState icon={BookOpen} title={t('content.libraryEmpty')} description={t('content.emptyHint')} />}
          {order.map((kind) => {
            const group = items?.filter((i) => (i.libraryKind ?? 'document') === kind) ?? []
            if (!group.length) return null
            return (
              <div key={kind}>
                <h2 className="text-2xl font-semibold">{t(`content.libraryGroups.${kind}`)}</h2>
                <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {group.map((i) => <li key={i.id}><LibraryCard item={i} /></li>)}
                </ul>
              </div>
            )
          })}
        </Container>
      </section>
    </>
  )
}
