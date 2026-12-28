# @geee-be/react-twui

## 2.3.12

### Patch Changes

- e9d8ece: Weekly dependency refresh (build tooling only, no runtime changes): TypeScript 6 (via npm alias), esbuild 0.28, @swc/core 1.16 + @swc/cli 0.8, chokidar 6, Biome 2.6, @types/node 26, rimraf 6.1. Bumped via deps/weekly-update PR #151.
- Updated dependencies [e9d8ece]
  - @geee-be/react-utils@1.5.2

## 2.3.11

### Patch Changes

- fdc12e2: Add explicit `.js` extensions to relative imports so published `.js` and `.d.ts` files resolve under `node16`/`nodenext` module resolution (fixes exports silently becoming `any`).

## 2.3.10

### Patch Changes

- f0c6c2e: Restore compound Card components in React Server Components while keeping client-side Card usage working.

## 2.3.9

### Patch Changes

- be4eb76: Fix Dialog and Sheet sharing one Radix Root: each compound now has its own root wrapper, so Dialog.Content no longer resolves to Sheet.Content (and vice versa)

## 2.3.8

### Patch Changes

- 89332ca: Revert
- 8bbdeea: Add 'use client' to compound component index files so sub-components (e.g. Dialog.Content) work when imported from React Server Components

## 2.3.7

### Patch Changes

- b13c567: Scrollbar offset

## 2.3.6

### Patch Changes

- 8fe2a9d: Change z-index on popover to put is above dialog
- 2864b36: Increase z-index of DropdownMenuSubContent
- a103ee6: pnpm version
- Updated dependencies [a103ee6]
  - @geee-be/react-utils@1.5.1

## 2.3.5

### Patch Changes

- 84c5b60: TextArea

## 2.3.4

### Patch Changes

- aeac259: Select popup to front

## 2.3.3

### Patch Changes

- 0456d20: CommandDialog trigger

## 2.3.2

### Patch Changes

- 028da3f: Fixing toast colors

## 2.3.1

### Patch Changes

- 9ee7ab0: Decrease button icon size

## 2.3.0

### Minor Changes

- adbcc7e: Remove forwardRef()

### Patch Changes

- 8777fb2: Don't force button to uppercase
- Updated dependencies [adbcc7e]
  - @geee-be/react-utils@1.5.0

## 2.2.13

### Patch Changes

- 4d7d9b3: consistent variants
- 9f14e86: change build target to esnext

## 2.2.12

### Patch Changes

- 5782b3c: Overflow for combobox button

## 2.2.11

### Patch Changes

- f4ec41d: Update Command and Select components to use min-h for height consistency

## 2.2.10

### Patch Changes

- 2e242d9: Refactor Async component to accept waitFor prop as a function and add storybook examples

## 2.2.9

### Patch Changes

- 9d09a54: Update Async component to allow waitFor prop as a Promise or function returning a Promise
- 7d73efa: Add FormSkeleton component

## 2.2.8

### Patch Changes

- b27aa45: Add min/max validation handling in FormYearPicker component

## 2.2.7

### Patch Changes

- 342ff1c: year picker: support for future
- 709889d: tweaks to button layout

## 2.2.6

### Patch Changes

- 7cd0a04: feat: add SheetPrimitiveContent to Sheet component exports

## 2.2.5

### Patch Changes

- 89f4a73: use client

## 2.2.4

### Patch Changes

- 76d4813: Change how CSS is referenced

## 2.2.3

### Patch Changes

- 11cc6ec: don't bundle

## 2.2.2

### Patch Changes

- 42a6425: trying to get compound components to work

## 2.2.1

### Patch Changes

- 2cbfcb1: fix compound exports

## 2.2.0

### Minor Changes

- aac0e91: Upgrade packages

### Patch Changes

- Updated dependencies [aac0e91]
  - @geee-be/react-utils@1.4.0

## 2.1.0

### Minor Changes

- 097cb9b: More compound components

### Patch Changes

- Updated dependencies [3e252a0]
  - @geee-be/react-utils@1.3.2

## 2.0.15

### Patch Changes

- 3642f0b: compound card

## 2.0.14

### Patch Changes

- 9f6d41f: join css

## 2.0.13

### Patch Changes

- 5b1b298: Add missing Tailwind CSS import to join component styles
- 854cf66: theme fixes

## 2.0.12

### Patch Changes

- 13f2f57: fix dialog animation

## 2.0.11

### Patch Changes

- 2942a3f: tweak packages

## 2.0.10

### Patch Changes

- 72b6cee: replace animation lib

## 2.0.9

### Patch Changes

- 1076221: missed dark menu colors

## 2.0.8

### Patch Changes

- b8d7c08: menu specific colors
- 563c6e7: fix: update like-card shape to use dynamic border radius variable

## 2.0.7

### Patch Changes

- 063d7eb: refactor: update card border radius variables for consistency
- 560e96f: Improved dropdown style

## 2.0.6

### Patch Changes

- b6bbdde: fix: dropdown menu style

## 2.0.5

### Patch Changes

- 4ece335: remove light-dark()

## 2.0.4

### Patch Changes

- dbd9fc6: fix: adjust button size variants for xs and sm

## 2.0.3

### Patch Changes

- 631fe95: fix: adjust layout for like-base-button utility

## 2.0.2

### Patch Changes

- 0da1b0a: Fix double content in icon button

## 2.0.1

### Patch Changes

- e7e22e2: refactor: Remove Cropper component styles from twui.css for better organization

## 2.0.0

### Major Changes

- 1cdc182: Upgrad to TailwindCSS v4

### Patch Changes

- Updated dependencies [1cdc182]
  - @geee-be/react-utils@1.3.1

## 1.7.3

### Patch Changes

- 3d6dc9e: fix: add asChild prop to ScrollArea component

## 1.7.2

### Patch Changes

- 4a8ff79: fix: update gutter variants in cardContentVariants and deprecate old values

## 1.7.1

### Patch Changes

- addf67d: fix: add 'uneven' gutter variant to cardContentVariants

## 1.7.0

### Minor Changes

- 7c049e1: Upgrade packages

### Patch Changes

- Updated dependencies [7c049e1]
  - @geee-be/react-utils@1.3.0

## 1.6.18

### Patch Changes

- 1720681: fix: update Select component to enhance styling for better layout

## 1.6.17

### Patch Changes

- 2a799a0: fix: update Async component to support render prop and improve type definitions

## 1.6.16

### Patch Changes

- f4bbc84: fix: add initialHint prop to Combobox and update CommandEmpty/Loading padding

## 1.6.15

### Patch Changes

- 458fd39: Change dialog and overlay z-index

## 1.6.14

### Patch Changes

- 156f9b8: revert lucide-react

## 1.6.13

### Patch Changes

- 4e135ec: refactor: update Combobox and Command components to include filter prop in Command

## 1.6.12

### Patch Changes

- f0022d9: update cmdk

## 1.6.11

### Patch Changes

- 1665068: feat: enhance CommandDialogProps with value and onValueChange for better state management

## 1.6.10

### Patch Changes

- 01bd9c3: feat: export CommandDialogProps interface and update CommandDialog to use shouldFilter prop

## 1.6.9

### Patch Changes

- 3cb0312: feat: add shouldFilter prop to CommandDialog for conditional filtering

## 1.6.8

### Patch Changes

- a7039e4: feat: update Combobox component to support asynchronous rendering and improve layout in trigger button
- 46d433c: feat: enhance Combobox and Command components with search functionality and improved icons
- bee57b9: feat: add inputIcon prop to ComboboxRoot for customizable icons

## 1.6.7

### Patch Changes

- 05044a2: shouldFilter=true

## 1.6.6

### Patch Changes

- 2b8dea3: Combobox: don't force shouldFilter=false

## 1.6.5

### Patch Changes

- 3e1f05d: adjust margin and padding values for card component variants

## 1.6.4

### Patch Changes

- 89e0a51: replace noWrap prop with ellipsis for text overflow handling

## 1.6.3

### Patch Changes

- 33847cd: WithIcon alignment

## 1.6.2

### Patch Changes

- eb90d42: update Alert component styles for expanded variant to use full width

## 1.6.1

### Patch Changes

- a27f4e9: FormInputFile
- f2c7d6f: DatePicker outline red when validation failed

## 1.6.0

### Minor Changes

- 3d1a935: Added calendar and date picker (WIP)

## 1.5.13

### Patch Changes

- ceb19b1: NoWrap option for WithIcon

## 1.5.12

### Patch Changes

- a129939: YearPicker

## 1.5.11

### Patch Changes

- db56676: Update Pagination component to use 'sm' size and add stories for documentation

## 1.5.10

### Patch Changes

- 14fd4cd: add Pagination component

## 1.5.9

### Patch Changes

- 421042e: revert Breadcrumb

## 1.5.8

### Patch Changes

- 6f73866: refactor: change BreadcrumbSeparator from 'li' to 'div' for improved semantics

## 1.5.7

### Patch Changes

- a705cbe: Undo data-href prop
- e412dfa: Remove top padding from Breadcrumb

## 1.5.6

### Patch Changes

- fde228a: Pass href to child when asChild in BreadcrumbLink

## 1.5.5

### Patch Changes

- 383bd33: fix: vertical alignment in breadcrumb

## 1.5.4

### Patch Changes

- ba27e9b: Breadcrumb inline; WithIcon component

## 1.5.3

### Patch Changes

- 1bf02d9: Fix vertical gap in BreadcrumbList

## 1.5.2

### Patch Changes

- 6cc1efd: Viewport class name for scroll area

## 1.5.1

### Patch Changes

- 74f588b: Export slot from radix-ui

## 1.5.0

### Minor Changes

- ad3b011: Update packages

### Patch Changes

- fb3e5d0: fix: double open file selector
- 512cc88: feat: restrict file input to single file selection
- Updated dependencies [ad3b011]
  - @geee-be/react-utils@1.2.0

## 1.4.13

### Patch Changes

- Updated dependencies [3ad787e]
  - @geee-be/react-utils@1.1.10

## 1.4.12

### Patch Changes

- 335a93f: fix: apply className to FormControl

## 1.4.11

### Patch Changes

- 10ea6f2: feat: skeleton shapes
- fb404de: feat: add FormControlProps prop

## 1.4.10

### Patch Changes

- 207c617: feat: add new TextBefore story and improve Input focus styles

## 1.4.9

### Patch Changes

- 3ee36ca: enhance Input component with before and after slots
- e4e83ff: fix: hiding className

## 1.4.8

### Patch Changes

- Updated dependencies [48e0d4e]
  - @geee-be/react-utils@1.1.9

## 1.4.7

### Patch Changes

- Updated dependencies [1aee5a6]
  - @geee-be/react-utils@1.1.8

## 1.4.6

### Patch Changes

- Updated dependencies [3ca7ee9]
  - @geee-be/react-utils@1.1.7

## 1.4.5

### Patch Changes

- 7279710: feat: export ImageSpec type from InputImage component

## 1.4.4

### Patch Changes

- 30410f9: feat: add gray variant to Button component and update default color

## 1.4.3

### Patch Changes

- 345e919: add AspectRatio component and update dependencies

## 1.4.2

### Patch Changes

- 1396696: export SheetPrimitiveContent

## 1.4.1

### Patch Changes

- 716c21d: refactor: update useSidebar function to arrow function syntax

## 1.4.0

### Minor Changes

- 8011d1e: Add Collapsible, DropdownMenu, Separator, Sheet, Sidebar from shadcn

### Patch Changes

- Updated dependencies [8011d1e]
  - @geee-be/react-utils@1.1.6

## 1.3.45

### Patch Changes

- ab0c15c: Revert Use client for FormInputImage render
- 70692ad: Use skeleton for input image on initial server render
- Updated dependencies [70692ad]
  - @geee-be/react-utils@1.1.5

## 1.3.44

### Patch Changes

- 23610f0: Ability to set image alt
- 17670a7: Use client for FormInputImage render

## 1.3.43

### Patch Changes

- d93f0f1: Changed mimeType to contentType

## 1.3.42

### Patch Changes

- 77fab84: More contrasting paper border
- c37a63c: Refactor re-usable input styling
- 5eba1b0: Print color optimization

## 1.3.41

### Patch Changes

- 8aa2849: Refactored out FormControl

## 1.3.40

### Patch Changes

- acb104c: Fix ripple on button

## 1.3.39

### Patch Changes

- e278853: Improve ripple when disabled

## 1.3.38

### Patch Changes

- 8d50650: Wrap Toaster as a client component

## 1.3.37

### Patch Changes

- 46f1fd5: Tweak default colors

## 1.3.36

### Patch Changes

- 22304ee: Fix TypeError

## 1.3.35

### Patch Changes

- 0c540df: Fix missing value for InputImage

## 1.3.34

### Patch Changes

- e2d7a12: InputImage value type

## 1.3.33

### Patch Changes

- 177565b: CSS

## 1.3.32

### Patch Changes

- c7c1065: CSS modules

## 1.3.31

### Patch Changes

- fcaab6a: Tweak dialog layout

## 1.3.30

### Patch Changes

- e69ee06: Revert button focus style

## 1.3.29

### Patch Changes

- ff50487: Switch hook library
- 6b180fb: Add YearOfBirthPicker

## 1.3.28

### Patch Changes

- d656be3: forwardRef for image input

## 1.3.27

### Patch Changes

- 68ea8f0: Try local styles

## 1.3.26

### Patch Changes

- b579458: Drawer inset variant
- 247de21: Add cropper and image input
- 2b7166c: lighten dark default color
- c83d376: Alert: center vertically

## 1.3.25

### Patch Changes

- 4caffd9: Add Drawer

## 1.3.24

### Patch Changes

- a78117b: Revert sub components

## 1.3.23

### Patch Changes

- 464eb24: Trial sub components with Card
- 78b3fd5: Add ShortcutKey
- Updated dependencies [464eb24]
  - @geee-be/react-utils@1.1.4

## 1.3.22

### Patch Changes

- 69a8a55: Add Spinner

## 1.3.21

### Patch Changes

- 88e7116: Add Toaster

## 1.3.20

### Patch Changes

- f2a64bf: Popover exports

## 1.3.19

### Patch Changes

- 3d05477: Add missing popover exports

## 1.3.18

### Patch Changes

- c63de52: Thumb styling

## 1.3.17

### Patch Changes

- dd1e546: Add ScrollArea

## 1.3.16

### Patch Changes

- 5d2bd6a: Small changes to IntutOtp

## 1.3.15

### Patch Changes

- cd8ab6e: Minor style tweaks
- 46c0a98: Add InputOtp
- bd1fa8f: fix focus issue in form fields

## 1.3.14

### Patch Changes

- d3657cf: Minor tweaks to card button and carousel

## 1.3.13

### Patch Changes

- d673db1: Improvements to Carousel

## 1.3.12

### Patch Changes

- b5d137c: Add Carousel
- Updated dependencies [b5d137c]
  - @geee-be/react-utils@1.1.3

## 1.3.11

### Patch Changes

- b6659db: Disable form controls based on formState

## 1.3.10

### Patch Changes

- 4b65cc4: Explicit asChild

## 1.3.9

### Patch Changes

- fc5a726: CardContent flex-col

## 1.3.8

### Patch Changes

- a515736: CardContent flex

## 1.3.7

### Patch Changes

- c8ba370: Add Skeleton

## 1.3.6

### Patch Changes

- f4829ef: Missed passing gap
- b4bc94b: Card parts asChild

## 1.3.5

### Patch Changes

- 2cdf974: CardContent add gap variant

## 1.3.4

### Patch Changes

- 8e4d02e: Added Avatar

## 1.3.3

### Patch Changes

- cc71686: Icons in breadcrumbs

## 1.3.2

### Patch Changes

- 0bebd0d: breadcrumb color

## 1.3.1

### Patch Changes

- e5af35c: Fix nextjs issues

## 1.3.0

### Minor Changes

- aaf0304: Change to Card exports

### Patch Changes

- aaf0304: Add Breadcrumb

## 1.2.11

### Patch Changes

- c01a9ba: Tidy up

## 1.2.10

### Patch Changes

- 8dce80f: Checkbox

## 1.2.9

### Patch Changes

- 7f91b66: Date input styling

## 1.2.8

### Patch Changes

- Updated dependencies [7c9d2da]
  - @geee-be/react-utils@1.1.2

## 1.2.7

### Patch Changes

- f95775c: inline label

## 1.2.6

### Patch Changes

- a948c3e: Hide "Info" title on tooltip

## 1.2.5

### Patch Changes

- 7cce640: Combobox and StaticCombobox
- 5863bd6: Theme fix

## 1.2.4

### Patch Changes

- a197172: Added Command, Popover, Dialog, Combobox

## 1.2.2

### Patch Changes

- bb4967b: Export card components explicitly

## 1.2.1

### Patch Changes

- bea8a8b: Simplified colors

## 1.2.0

### Minor Changes

- 110c629: Refactor card
- f3bfc8c: migrate from eslint & prettier to biome

### Patch Changes

- 96fafb1: increase gap between icon and text in button
- 388e5dd: Tweaks
- Updated dependencies [f3bfc8c]
  - @geee-be/react-utils@1.1.0
  - @geee-be/core@1.3.0

## 1.1.1

### Patch Changes

- aada3ac: Fix build

## 1.1.0

### Minor Changes

- 58aa805: Tidy up theme building

### Patch Changes

- 3c90f87: Improve dark mode consistency

## 1.0.14

### Patch Changes

- 3cd4c0d: User react-hook-form for form controls
- 32d738b: Override default color

## 1.0.13

### Patch Changes

- 0ec66f3: Changed control colors to use default color theme
- 745c10d: FormSelect control
- 55d7c93: Tweak form controls

## 1.0.12

### Patch Changes

- f771d58: FormInput control
- 7555b5d: Added Select control
- 9506cb9: Control focus color
- fb1047b: Improved tooltip colors

## 1.0.11

### Patch Changes

- 6c25a33: Fix contro colors

## 1.0.10

### Patch Changes

- e91988f: Add Input and Join controls

## 1.0.9

### Patch Changes

- 4b835af: Alter dark detection

## 1.0.8

### Patch Changes

- 6e46225: Set color-scheme
- e5a5ea4: Component rool classNames

## 1.0.7

### Patch Changes

- 9658df3: Root card not transparent

## 1.0.6

### Patch Changes

- b85bd01: Card

## 1.0.5

### Patch Changes

- Updated dependencies [59874a9]
  - @geee-be/react-utils@1.0.7

## 1.0.4

### Patch Changes

- 5aa7200: remove console.log
- Updated dependencies [5aa7200]
  - @geee-be/react-utils@1.0.6

## 1.0.3

### Patch Changes

- 9df623a: Alert
- 36b9ec7: Button

## 1.0.2

### Patch Changes

- b80e993: twui

## 1.0.1

### Patch Changes

- 6d7b992: Added twui
