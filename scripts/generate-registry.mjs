import { readFileSync, writeFileSync, readdirSync, cpSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

const componentsDir = resolve(import.meta.dirname, '..', '.resources', 'components', 'ui')
const libDir = resolve(import.meta.dirname, '..', '.resources', 'lib')
const registryDir = resolve(import.meta.dirname, '..', 'registry')
const destComponentsDir = resolve(import.meta.dirname, '..', 'components')

const depMap = {
  'tailwind-variants': ['tailwind-variants'],
  'react-native-svg': ['react-native-svg'],
  'react-native-reanimated': ['react-native-reanimated'],
}

function detectDeps(content) {
  const deps = new Set()
  for (const [pkg, pkgDeps] of Object.entries(depMap)) {
    if (content.includes(`from '${pkg}'`)) {
      for (const d of pkgDeps) deps.add(d)
    }
  }
  return [...deps]
}

const localImportRE = /from '\.\/(.+?)'/g

function detectLocalImports(content) {
  const imports = new Set()
  let match
  while ((match = localImportRE.exec(content)) !== null) {
    imports.add(match[1])
  }
  return [...imports]
}

function guessDescription(name) {
  const map = {
    accordion: 'Collapsible accordion component for showing/hiding content',
    'alert-dialog': 'Modal dialog for alerts and confirmations',
    alert: 'Alert component for displaying notifications',
    'aspect-ratio': 'Component for maintaining aspect ratio',
    avatar: 'Avatar component for user profile images',
    badge: 'Badge component for labels and statuses',
    breadcrumb: 'Breadcrumb navigation component',
    button: 'Reusable button component with multiple variants',
    calendar: 'Calendar date picker component',
    card: 'Card component for displaying content in a contained area',
    carousel: 'Carousel component for cycling through items',
    chart: 'Chart component for data visualization',
    checkbox: 'Checkbox input component',
    collapsible: 'Collapsible panel component',
    combobox: 'Combobox input with autocomplete',
    command: 'Command palette component',
    'context-menu': 'Context menu component',
    'data-table': 'Data table component for displaying tabular data',
    'date-picker': 'Date picker component',
    dialog: 'Modal dialog component',
    drawer: 'Drawer component for side panels',
    'dropdown-menu': 'Dropdown menu component',
    form: 'Form component with validation',
    'hover-card': 'Hover card for previews',
    input: 'Text input component',
    'input-otp': 'One-time password input component',
    label: 'Label component for form fields',
    menubar: 'Menu bar component',
    'navigation-menu': 'Navigation menu component',
    pagination: 'Pagination component',
    popover: 'Popover component for floating content',
    progress: 'Progress bar component',
    'radio-group': 'Radio group component',
    resizable: 'Resizable panel component',
    'scroll-area': 'Scroll area component',
    select: 'Select dropdown component',
    separator: 'Separator component',
    sheet: 'Sheet component for slide-in panels',
    skeleton: 'Skeleton loading component',
    slider: 'Slider input component',
    sonner: 'Sonner toast notification component',
    switch: 'Switch toggle component',
    table: 'Table component',
    tabs: 'Tabs component',
    text: 'Text component with typography variants',
    textarea: 'Textarea input component',
    toast: 'Toast notification component',
    toggle: 'Toggle button component',
    'toggle-group': 'Toggle group component',
    tooltip: 'Tooltip component',
    typography: 'Typography components for headings and text',
  }
  return map[name] || `${name} component`
}

mkdirSync(registryDir, { recursive: true })
mkdirSync(destComponentsDir, { recursive: true })

const files = readdirSync(componentsDir)
  .filter(f => f.endsWith('.tsx'))
  .sort()

const componentNames = files.map(f => f.replace('.tsx', ''))

const index = { components: [...componentNames, 'cn'] }
writeFileSync(resolve(registryDir, 'index.json'), JSON.stringify(index, null, 2))
console.log(`registry/index.json — ${componentNames.length + 1} entries`)

const handledLocal = new Set()

for (const file of files) {
  const name = file.replace('.tsx', '')
  const content = readFileSync(resolve(componentsDir, file), 'utf-8')
  const deps = detectDeps(content)
  const localImports = detectLocalImports(content)

  const filesList = [
    {
      source: `/components/${file}`,
      target: `src/components/ui/${file}`,
    },
  ]

  // Add any locally imported component files
  for (const localName of localImports) {
    const localFile = `${localName}.tsx`
    const localPath = resolve(componentsDir, localFile)
    if (localPath) {
      filesList.push({
        source: `/components/${localFile}`,
        target: `src/components/ui/${localFile}`,
      })
      handledLocal.add(localName)
    }
  }

  const meta = {
    name,
    description: guessDescription(name),
    dependencies: deps,
    files: filesList,
  }

  writeFileSync(resolve(registryDir, `${name}.json`), JSON.stringify(meta, null, 2) + '\n')

  const src = resolve(componentsDir, file)
  const dest = resolve(destComponentsDir, file)
  cpSync(src, dest)

  console.log(`${name}`)
}

// Add cn utility to registry
const cnContent = readFileSync(resolve(libDir, 'cn.ts'), 'utf-8')
const cnMeta = {
  name: 'cn',
  description: 'Utility function for merging Tailwind CSS classes with conflict resolution',
  dependencies: ['clsx', 'tailwind-merge'],
  files: [
    {
      source: '/components/cn.ts',
      target: 'src/lib/cn.ts',
    },
  ],
}
writeFileSync(resolve(registryDir, 'cn.json'), JSON.stringify(cnMeta, null, 2) + '\n')
cpSync(resolve(libDir, 'cn.ts'), resolve(destComponentsDir, 'cn.ts'))
console.log('cn')

console.log('\nDone — registry and components generated.')
