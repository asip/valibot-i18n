# Valibot I18n for Vue I18n

This id i18n tnaslations for Valibot + Vue I18n.

## Introduction

```bash
pnpm i @valibot-i18n/vue
```

## Usage

```
import { useI18n } from 'vue-i18n'

import { useValibotConfig } from '@valibot-i18n/vue'
import { maxLength, schemaMessage } from '@valibot-i18n/vue'

export const useValibotI18n = () => {
  const i18n = useI18n()
  const { locale } = i18n

  const { setup } = useValibotConfig({ lang: locale.value })

  setup(() => {
    schemaMessage(i18n)
    maxLength(i18n)
  })
}
```

```
import { useValibotConfig } from '...'

useValibotConfig()
```

## Locales

### JS/TS

https://github.com/asip/valibot-i18n/tree/main/packages/vue/src/locales

### JSON

https://github.com/asip/valibot-i18n/tree/main/packages/vue/src/locales/json

## App that use Valibot I18n for Vue I18n

<https://github.com/asip/easel-legacy>
