# Sumanth voice copy: engineer hand-off

39 copy changes across 22 screens: onboarding, create flow, editor, templates and import. From the before/after review of 8 December 2026. Nothing is in the code yet.

## How to apply

1. Change the label in `public/assets/language/ui/en.json` for each key below. Keys were checked on `origin/main` (10 Dec) and `origin/madhu-new-createflow`.
2. Sync the 12 locales with `node .claude/skills/sync-language-keys/scripts/langsync.js`: `report --keys <keys> --out lang_work.json`, fill in the translations, `apply lang_work.json`, then `verify --keys <keys>` (must print 0 errors). The login page (row 1) is in the pdlogin repo, which this script does not cover.
3. Where a row names an in-code fallback, change that string too, or it shows when the label is missing.
4. Keep every `{placeholder}` as it is. Numbers in the Before and After columns are sample values from the review screens.
5. Use the curly ellipsis `…`, never `...`.

## What kind of change

| Change | Rows | What to do |
|---|---|---|
| Text | 24 | Change the en.json label. |
| New key | 4 | The key is shared with other screens. Add a new key for this screen; leave the old one. |
| Code | 4 | The words need a code change: a new value passed in, a fixed line or an ellipsis fix. |
| Not built yet | 6 | The screen or line is not in main or madhu-new-createflow yet. Use this copy when it is built. |
| Already done | 1 | Listed so the count matches the review page. No change. |

Screenshots: `screens/<screen>-before.webp` and `-after.webp`. Red boxes mark the words that change.

## Code fixes

Row 16, `src/chat/components/CyclingLabel.jsx:45`. Today:

```js
const withEllipsis = (phrase) => `${(phrase || "").replace(/\.+$/, "")}...`;
```

Change to:

```js
const withEllipsis = (phrase) => `${(phrase || "").replace(/(\.+|…)$/, "")}…`;
```

Every cycling label then ends in one `…`.

## Onboarding

| # | Screen | Before | After | Key · where | Change | Note |
|---|---|---|---|---|---|---|
| 1 | Log in | 2× free credits with your work email. | **Use a work email for $80 in free credits.** | `auth_work_bonus` · pdlogin repo · public/assets/json/login/en.json | Text | Separate repo (login page), branch qa-main. langsync does not cover pdlogin; update its 12 locale files by hand. The same page still says 2× in auth_hint_work, auth_hint_personal and auth_continue_claim. Those are not in this list, so hold this row until Mani decides on them. Branch feature/login-v2 reads "Use your work email for 2x free credits.". |
| 2 | Project step; Project step, Advanced options open; Project step, filled in; Project step, no website | Create project reads the site's public pages: about, products, pricing, customers and news. | **We read only the site's public pages: about, products, pricing, customers and news.** | `nob_site_help` · madhu-new-createflow | Text |  |
| 3 | Project step; Website error | Skip now and set up a project any time from the sidebar. | **You can set up a project later from Projects in the sidebar.** | `nob_skip_note` · madhu-new-createflow | Text |  |
| 4 | Project step, Advanced options open; Project step, no website | Click to upload | **Choose files** | `clicktoupload` · madhu-new-createflow | New key | Onboarding project step upload box: NewOnboardingProject.jsx:182 to 186 (madhu-new-createflow only). The key is shared with the Import screen (ImportScreen.jsx), the create page (OnboardLandingUI.jsx) and the Projects page (ProjectsKnowledge.jsx). Import takes 1 file, so "Choose files" does not fit there. Add a new key for the onboarding box only. |
| 5 | Project step, Advanced options open; Project step, no website | or drag and drop | **or drop them here** | `ordraganddrop` · madhu-new-createflow | New key | Same as the row above: a new key for the onboarding upload box only. |
| 6 | Project step, Advanced options open; Project step, no website | PDFs, documents or other text to | **Every deck in this project** | `pdfsdocumentsorothertextto` · main and madhu-new-createflow | Text | Reads as one sentence with the next row; change both together. Both keys also label the Projects page upload box (ProjectsKnowledge.jsx), where the new words read right too. |
| 7 | Project step, Advanced options open; Project step, no website | reference in the project | **can use what you add here** | `referenceintheproject` · main and madhu-new-createflow | Text | Second half of the row above. |
| 8 | Instructions dialog | Describe your project. AI uses this to match your style and preferences in every deck. | **Every deck in this project follows them. Name the tone, the numbers to use and what to avoid.** | `tellusaboutyourproject` · main and madhu-new-createflow | Text | Used by 2 dialogs with the same title: ProjectInstructionsPopup.jsx and the onboarding one (NewOnboardingProject.jsx). The new words fit both. |
| 9 | Files ready, dialog | Your Zendesk project knowledge is ready | **All 7 Zendesk files are ready** | Not in main or madhu-new-createflow | Not built yet | Template: "Your {company} project knowledge is ready" becomes "All {n} {company} files are ready". Needs the file count. |
| 10 | Files ready, dialog | This deck was made before your 7 files finished processing. Regenerate it to use them. Regenerating writes every slide again and replaces your edits. | **This deck was made before they finished. Regenerating rewrites every slide with them and replaces your edits. New decks use them from now on.** | Not in main or madhu-new-createflow | Not built yet |  |

## Create flow

| # | Screen | Before | After | Key · where | Change | Note |
|---|---|---|---|---|---|---|
| 11 | Add files menu | Project knowledge | **Add from a project** | `project_knowledge` · madhu-new-createflow | New key | Add files menu item (OnboardLandingUI.jsx:3085). project_knowledge also labels the pricing table row (FeatureTableScreen.jsx). Add a new key for the menu item; keep project_knowledge. |
| 12 | Design gallery | A look for this deck. Items tagged Workspace are shared with everyone in your workspace. | **Choose a look for this deck. Items tagged Workspace are shared with everyone in your workspace.** | `looks_modal_sub` · main and madhu-new-createflow | Text | Also update the in-code fallback for looks_modal_sub in LooksPicker.jsx. |
| 13 | Design gallery | Add new Brand Kit | **Create a Brand Kit** | `brandkit_add_new` · main and madhu-new-createflow | Text | Read once, by the add card in BrandKitList.jsx (AddNewCard). That card shows on the Brand Kits page and in the Design gallery; the new words fit both. |
| 14 | Improve prompt | Undo improve | **Undo rewrite** | `cpb_improve_undo` · madhu-new-createflow | Text | On madhu-new-createflow this key reads "Undo improvement". Same change. |
| 15 | Reading your prompt | We check what your deck needs before we ask anything. Nothing is made yet. | **We check what your deck needs before we ask anything. No slides are written yet.** | `cpq_reading_sub` · madhu-new-createflow | Text |  |
| 16 | Reading your prompt | Checking who this deck is for…... | **Checking who this deck is for…** | `chat_step_audience_check` · main and madhu-new-createflow | Code | The label is right; the code adds a second ellipsis. src/chat/components/CyclingLabel.jsx:45 withEllipsis strips trailing dots but not "…", then adds 3 dots. Strip both and add one "…". See Code fixes above. CreationBottomLoader.jsx already handles "…"; no change there. |
| 17 | Questions after Create | All 4 are optional. Anything to read, add it under the questions. | **All 4 are optional. Add anything we should read under the questions.** | `cpq_one_sub_material` · madhu-new-createflow | Text | The key uses {n} for the count; keep it. |
| 18 | Streaming generation, final touches | Final touches | **Polishing your deck** | `gs_title_polish` · main and madhu-new-createflow | New key | Change the heading only. gs_title_polish is also the step label in the step list, which stays "Final touches" (DeckBuildingScreen.jsx:151 on main, :153 on madhu-new-createflow). Add a new key for the heading (:389 on main, :391 on madhu-new-createflow). |
| 19 | Streaming generation, final touches | One last pass over all 13 slides | **Polishing all 13 slides** | `gs_now_polish` · main and madhu-new-createflow | Text | The key uses {total} for the count; keep it. |
| 20 | Streaming generation, final touches | Your slides are drawn. Skip to open your deck now. | **All 13 slides are drawn. Skip to open the deck now.** | `gs_bar_drawn` · main and madhu-new-createflow | Code | Key text becomes "All {total} slides are drawn. Skip to open the deck now." In DeckBuildingScreen.jsx (:599 on main, :601 on madhu-new-createflow), change lang("gs_bar_drawn") to fill("gs_bar_drawn", { total }). |

## Editor

| # | Screen | Before | After | Key · where | Change | Note |
|---|---|---|---|---|---|---|
| 21 | Editor, Plan | 3 different layouts · most used on 46% · longest run 6 | **3 layouts · most used on 46% of slides · up to 6 in a row** | Not in main or madhu-new-createflow | Not built yet | Template: "{n} layouts · most used on {p}% of slides · up to {r} in a row". |
| 22 | Editor, Sources | Figures backed | **Figures sourced** | Not in main or madhu-new-createflow | Not built yet |  |
| 23 | Editor, Style | The design tokens every slide is drawn with, read from this deck's theme. A change applies to every slide and is one undo. | **The design tokens every slide is drawn with, read from this deck's theme. A change applies to every slide; one undo reverts it.** | `sg_intro` · madhu-new-createflow | Not built yet | Nothing to change today: on madhu-new-createflow sg_intro has the first sentence only. Use the new second sentence if it ships. |
| 24 | Editor, Style | Presentation style | **Deck style** | `sg_presentation_style` · madhu-new-createflow | Text | Style panel only. Do not change presentationstyle: MoodSelectorScreen.jsx uses it. |
| 25 | Editor, Style | 3 different, the most used on 46% of slides | **3 layouts · most used on 46% of slides** | `sg_layouts_value` · madhu-new-createflow | Text | Key text: "{n} different, the most used on {p}% of slides" becomes "{n} layouts · most used on {p}% of slides". |
| 26 | Editor, Style | Brand kit | **Brand Kit** | `brandkit` · madhu-new-createflow | Already done | Already right: the Style card title uses brandkit, which reads "Brand Kit" (StyleGuideView.jsx:305). |
| 27 | Editor, Style | This deck has a brand kit applied. Change or swap it in the Style panel. | **This deck has a Brand Kit applied. Change or swap it in the Style panel.** | `sg_kit_on` · madhu-new-createflow | Text |  |
| 28 | Editor, Style | Apply a brand kit | **Apply a Brand Kit** | `sg_apply_kit` · madhu-new-createflow | Text | Brand Kit is a named feature, so it takes capitals. Not in this list: sg_kit_none, sg_save_to_kit, sg_look_confirm_title, sg_look_kit_new, sg_look_create_note and sg_look_kit_edit_note also say "brand kit". Leave them until Mani confirms. |

## Templates

| # | Screen | Before | After | Key · where | Change | Note |
|---|---|---|---|---|---|---|
| 29 | Template, your context | Share your own context, | **Add your own content,** | `use_template_context_title` · main and madhu-new-createflow | Text | Used only in RefreshContextScreen.jsx. The line runs on into one of 3 subtitles (use_template_context_subtitle, ref_context_subtitle_deck, ref_context_subtitle_ppt); all 3 read right after the change. |

## Import

| # | Screen | Before | After | Key · where | Change | Note |
|---|---|---|---|---|---|---|
| 30 | Import, reading the deck; Import, options; Import, settings after picking Redesign | Uploaded your content | **Uploaded your deck** | `pptimport_uploaded_content_title` · main and madhu-new-createflow | Text | Also update the fallback in PptxImportChatFlow.jsx. |
| 31 | Import, reading the deck | Pieces are clicking... | **Unpacking your slides…** | Not in main or madhu-new-createflow | Not built yet | Today's import reading screen (PptxAnalyzeProgress) shows fixed status lines, so nothing to change there. The new import screen in the design build shows a rotating filler line (ResearchProgress, from GENERIC_PHRASES in src/chat/loadingPhrases.js). When it is built, show one fixed line, "Unpacking your slides…", under a new key. |
| 32 | Import, options; Import, settings after picking Redesign | Pick one. We fill in the rest from what is on your slides; change anything. | **Pick one. We fill in the rest from your slides; you can change any of it.** | `pim_ready_sub` · madhu-new-createflow | Text |  |
| 33 | Import, options; Import, settings after picking Redesign | Analysed your content | **Read every slide** | `pptimport_analyzed_content_title` · main and madhu-new-createflow | Text | Also update the in-code fallbacks in PptxImportChatFlow.jsx (3 on madhu-new-createflow: lines 187, 230, 252). |
| 34 | Import, options; Import, settings after picking Redesign | Fix words and narrative | **Same look, new words and flow** | `pptimport_cat_edit_tagline` · main and madhu-new-createflow | Text | Also update taglineFallback in PptxQuestionFlowCard.jsx. |
| 35 | Import, options; Import, settings after picking Redesign | Different audience or purpose | **Same deck, new audience or goal** | `pptimport_cat_adapt_tagline` · main and madhu-new-createflow | Text | Also update taglineFallback in PptxQuestionFlowCard.jsx. |
| 36 | Import, over the slide limit | Your PPT has 40 slides. Starter plan supports up to 12 slides. | **This deck has 40 slides. Starter imports the first 12.** | `pptx_import_cap_title` · main and madhu-new-createflow | Code | Key text becomes "This deck has {0} slides. {1} imports the first {2}." (main reads "{1} supports up to {2} slides.", madhu-new-createflow "The {1} supports up to {2} slides."). {1} must be the plan name alone (Starter, Pro, Gold). Do not relabel pptx_import_plan_*: pim_gate_sub, pim_gate_bar and pim_paid_on use them. Add plan-name-only keys for this card, update PLAN_NAME_FALLBACKS (PptxSlideCapCard.jsx:21) and the cap_title fallbacks. |
| 37 | Import, over the slide limit | Get Pro plan | **Move to Pro** | `pptx_import_get_pro` · main and madhu-new-createflow | Text | Also update the fallback in PptxSlideCapCard.jsx ("Get Pro Plan"). Not in this list: people on education plans see pptx_import_get_student / pptx_import_get_teacher ("Get Student plan") here instead; leave them until Mani confirms. |
| 38 | Import, over the slide limit | Get Gold plan | **Move to Gold** | `pptx_import_get_gold` · main and madhu-new-createflow | Text | Also update the fallback in PptxSlideCapCard.jsx ("Get Gold Plan"). |
| 39 | Import, over the slide limit | Continue with Starter plan | **Stay on Starter** | `pptx_import_continue_plan` · main and madhu-new-createflow | Code | The card builds this from pptx_import_continue_plan, "Continue with {0}", which becomes "Stay on {0}" with the plan name alone (see row 36). Do not change orcontinuewithfreeplan: same words, but every upgrade pop-up uses it (TriggerPopUp.jsx). |

## Files in this folder

- `HANDOFF.md`: this page.
- `copy-changes.csv`: the same rows for a tracker, plus why each line changed and where it lives in Mani's design build.
- `screens/`: before and after for all 22 screens, 44 images.
