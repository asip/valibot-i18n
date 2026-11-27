import type { Composer } from 'vue-i18n'
import * as v from 'valibot'

export const schemaMessage = (i18n: Composer) => {
  const { t, locale } = i18n
  v.setSchemaMessage(
    (issue) =>
      t('valibot.schemaMessage', {
        received: issue.received,
        expected: issue.expected ?? '',
      }),
    locale.value,
  )
}
