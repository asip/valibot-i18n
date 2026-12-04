import type { Composer } from 'vue-i18n'
import * as v from 'valibot'

export const nonTrimmed = (i18n: Composer) => {
  const { t, locale } = i18n
  v.setSpecificMessage(
    v.nonTrimmed,
    (issue) => t('valibot.actions.nonTrimmed', { received: issue.received }),
    locale.value,
  )
}
