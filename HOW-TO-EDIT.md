# How to edit this website (no coding needed)

You only ever edit **text files**. Open them in any text editor (Notepad, TextEdit, VS Code),
change the words between the quotation marks `"like this"`, and save.
Don't delete the quotes, commas or brackets around the words.

---

## 1. Change the colors / fonts of the whole site (light AND dark mode)
Open **`src/theme.js`**. To re-theme everything, change just two lines:
`brand.primary` and `brand.secondary` (buttons, links, gradients, glows and badges all follow).
The same file has the light-mode and dark-mode palettes, fonts, how round the boxes are,
and `defaultMode` ("system", "light" or "dark"). Visitors can switch with the sun/moon button.
Use any "color picker" website to find a color code like `#0284c7`.

## 2. Change the words on a page
Every page is one file inside **`src/content/pages/`**. The folders mirror the website:

| address on the site                          | file                                                    |
|----------------------------------------------|---------------------------------------------------------|
| Home                                         | `home.json`                                             |
| /faq                                         | `faq.json`                                              |
| /airline                                     | `airline.json`                                          |
| /travel-guides/around-the-world/asia         | `travel-guides/around-the-world/asia.json`              |
| Toronto                                      | `travel-guides/around-the-world/north-america/canada/toronto.json` |

Pages that say *"Content for this page is coming soon"* were empty on the old site too –
just replace that with your own blocks (see below).

### Page blocks
A page is a list of blocks, shown top to bottom. To reorder, move a whole `{ ... }` block.
To remove one, delete the whole `{ ... }` (and a comma if needed).

| `"type"`   | what it shows                              | fields you can edit |
|------------|--------------------------------------------|---------------------|
| `header`   | the big title banner at the top            | pill, title, tagline, text, buttons (text + link), style (`"hero"` = very large, `"banner"` = soft, none = compact) |
| `heading`  | a section title with an underline          | text |
| `cards`    | a grid of boxes                            | columns, items → icon (an emoji), badge, title, text, note, link, linkText |
| `qa`       | question & answer boxes (FAQ)              | items → question, answer |
| `table`    | a table                                    | headers, rows |
| `columns`  | the 3 link columns (rail / rides / cars)   | heading, items → title, links → text, link, description |
| `note`     | light-blue "Quick Tip" box                 | text |
| `banner`   | white centered message box                 | text |
| `cta`      | dashed "call us" box                       | title, text |
| `panel`    | centered box with buttons                  | title, text |
| `fineprint`| small grey print                           | text |
| `text`     | plain heading + paragraphs                 | heading, text |

To add a card / question / table row, copy an existing `{ ... }` item, paste it after
it, put a comma between them, and change the words.

### Little text tricks (work in any `text` / `answer` / table cell)
- `**bold words**` → **bold words**
- `[click here](https://example.com)` → a link
- `[[Button text|https://example.com]]` → a button (use `/faq` instead of a web address to link inside the site)
- A blank line (`\n\n` inside the quotes) starts a new paragraph.
- Lines that start with `- ` become bullet points (separate lines with `\n`).
- To scroll within the same page, link to `#name` and add `"anchor": "name"` to the block you want to jump to.

## 3. Change the menu, site name, logo, phone, footer
Open **`src/content/site.json`**.
- `menu` – the top menu. It can nest as deep as you like (`"children"`). On a computer a menu
  with 3+ levels becomes a big multi-column menu automatically; on phones it becomes a tap-to-expand list.
- `footer.columns` – the link columns at the bottom. `phone`, `tagline`, `siteName` are used in the header/footer.
- Logo picture: put the file in the `public` folder and write `"logoImage": "/logo.png"`.

## 4. Add a brand-new page
1. Copy any file in `src/content/pages/` and rename it, e.g. `visa-info.json`
   (the file name becomes the address: `.../#/visa-info`). Use lowercase, no spaces.
2. Change its words.
3. Add it to the menu in `src/content/site.json`: `{ "label": "Visa Info", "path": "/visa-info" }`

## 5. Pictures
Put the picture in the `public` folder and (for the logo) use its name as shown above.

## 6. See your changes / publish
- Preview: run `npm run dev` and open the address it prints.
- Publish: run `npm run build`, then upload everything inside the `dist` folder to your hosting.

## For developers: how the code is organised
```
src/theme.js                 <- the only styling file a non-coder touches
src/content/                 <- all words: site.json (menu/footer) + pages/**.json
src/lib/                     <- applyTheme (CSS variables), useColorMode (dark mode), menu + page helpers
src/components/layout/       <- Header, DesktopNav (mega menu), MobileNav (accordion), Footer, Breadcrumbs, ThemeToggle
src/components/blocks/       <- one component per block type + index.js registry (add new block types here)
src/components/ui/           <- SmartLink, RichText, Icons
src/styles/                  <- tokens (derived colors), base, header, footer, hero, blocks
```
