import { PageView } from '../../layout/PageView'
import { useLocale } from '../../i18n/useLocale'

export default function AboutPage() {
  const { strings } = useLocale()

  return <PageView title={strings.nav.about} />
}
