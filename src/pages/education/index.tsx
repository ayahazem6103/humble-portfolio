import { PageView } from '../../layout/PageView'
import { useLocale } from '../../i18n/useLocale'

export default function EducationPage() {
  const { strings } = useLocale()

  return <PageView title={strings.nav.education} />
}
