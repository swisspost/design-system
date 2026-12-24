import { PostLogo } from '@swisspost/design-system-components-react';
import {
  PostIconExplosives,
  PostIconLetter,
  PostIconLetterSolid,
} from '@swisspost/design-system-components-react/icons';
import {
  PostAccordion,
  PostAccordionItem,
  PostAutocomplete,
  PostAvatar,
  PostBanner,
  PostClosebutton,
  PostCollapsible,
  PostCollapsibleTrigger,
  PostDatePicker,
  PostLanguageMenu,
  PostLanguageMenuItem,
  PostLinkarea,
  PostListbox,
  PostListboxOption,
  PostMenu,
  PostMenuItem,
  PostMenuTrigger,
  PostNumberInput,
  PostPagination,
  PostPopover,
  PostPopoverTrigger,
  PostProgressbar,
  PostRating,
  PostStepper,
  PostStepperItem,
  PostTabItem,
  PostTabPanel,
  PostTabs,
  PostTogglebutton,
  PostTooltip,
  PostTooltipTrigger,
} from '@swisspost/design-system-components-react/server';
import Link from 'next/link';
import { use } from 'react';
import { pruneComponents } from '../exclude-components';
import { getExcludedComponents } from '../excluded-components-params';

type SearchParams = { exclude?: string | string[] };

// `searchParams` is only given when rendered as a page; the client only `/csr` page renders it plain.
export default function Home({ searchParams }: { readonly searchParams?: Promise<SearchParams> }) {
  const excludedComponents = getExcludedComponents(searchParams ? use(searchParams).exclude : []);

  return pruneComponents(
    <>
      <h1>Design System Components</h1>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea debitis ex rem minus! Ut
        mollitia deserunt iure impedit. Enim, officia. Fugiat, cupiditate repellat? Excepturi est
        iusto suscipit, omnis iste laboriosam!
      </p>

      <h2>Accordion</h2>
      <PostAccordion headingLevel={3}>
        <PostAccordionItem>
          <span slot="header">Titulum 1</span>
          <div>
            <p>Contentus momentus vero siteos et accusam iretea et justo.</p>
          </div>
        </PostAccordionItem>

        <PostAccordionItem>
          <span slot="header">Titulum 2</span>
          <div>
            <p>Contentus momentus vero siteos et accusam iretea et justo.</p>
          </div>
        </PostAccordionItem>

        <PostAccordionItem>
          <span slot="header">Titulum 3</span>
          <div>
            <p>Contentus momentus vero siteos et accusam iretea et justo.</p>
          </div>
        </PostAccordionItem>
      </PostAccordion>

      <h2>Avatar</h2>
      <PostAvatar firstname="Firstname" lastname="Lastname"></PostAvatar>

      <h2>Banner</h2>
      <PostBanner>
        <p>Contentus momentus vero siteos et accusam iretea et justo.</p>
      </PostBanner>

      <h2>Close Button</h2>
      <div className="position-relative">
        <PostClosebutton>Close button</PostClosebutton>
      </div>

      <h2>Collapsible</h2>
      {/* The aria attributes need to be defined on the button already, otherwise nextjs will report a hydration error */}
      <PostCollapsibleTrigger for="6a91848c-16ec-4a23-bc45-51c797b5b2c3--default">
        <button
          className="btn btn-secondary"
          aria-expanded={true}
          aria-controls="6a91848c-16ec-4a23-bc45-51c797b5b2c3--default"
        >
          Toggle Collapsible
        </button>
      </PostCollapsibleTrigger>

      <PostCollapsible id="6a91848c-16ec-4a23-bc45-51c797b5b2c3--default">
        <p className="border rounded p-24">
          Contentus momentus vero siteos et accusam iretea et justo.
        </p>
      </PostCollapsible>

      <h2>Date Picker</h2>
      <PostDatePicker
        textToggleCalendar="Open calendar"
        textNextDecade="Next decade"
        textNextMonth="Next month"
        textNextYear="Next year"
        textPreviousDecade="Previous decade"
        textPreviousMonth="Previous month"
        textPreviousYear="Previous year"
        textSwitchYear="Switch to year view"
      >
        <input className="form-control" type="text" />
        <p className="form-hint">Format: DD.MM.YYYY</p>
      </PostDatePicker>

      <div className="d-flex flex-wrap gap-16">
        <div>
          <h2>Date Picker (inline)</h2>
          <PostDatePicker
            inline={true}
            textNextDecade="Next decade"
            textNextMonth="Next month"
            textNextYear="Next year"
            textPreviousDecade="Previous decade"
            textPreviousMonth="Previous month"
            textPreviousYear="Previous year"
            textSwitchYear="Switch to year view"
          >
            <input className="form-control" type="text" />
            <p className="form-hint">Format: DD.MM.YYYY</p>
          </PostDatePicker>
        </div>
        <div>
          <h2>Date Picker (inline, 6 rows)</h2>
          <PostDatePicker
            id="inline-date-picker-six-rows"
            inline={true}
            locale="en"
            textNextDecade="Next decade"
            textNextMonth="Next month"
            textNextYear="Next year"
            textPreviousDecade="Previous decade"
            textPreviousMonth="Previous month"
            textPreviousYear="Previous year"
            textSwitchYear="Switch to year view"
          >
            <input className="form-control" type="text" defaultValue="2026-08-15" />
          </PostDatePicker>
        </div>
      </div>

      <h2>Autocomplete</h2>
      <PostAutocomplete clearable={true} textAvailableSuggestions="{count} suggestions available">
        <div className="form-floating">
          <input
            type="text"
            id="autocomplete-country"
            className="form-control"
            placeholder="Search for a country"
          />
          <label htmlFor="autocomplete-country">Country</label>
        </div>
        <PostListbox>
          <PostListboxOption value="Switzerland"></PostListboxOption>
          <PostListboxOption value="Germany"></PostListboxOption>
          <PostListboxOption value="France"></PostListboxOption>
          <PostListboxOption value="Italy"></PostListboxOption>
        </PostListbox>
      </PostAutocomplete>

      <h2>Icons</h2>

      <div className="d-flex gap-16 flex-wrap">
        <figure>
          <PostIconLetter className="fs-2"></PostIconLetter>
          <figcaption>Line Icon</figcaption>
        </figure>
        <figure>
          <PostIconLetterSolid className="fs-2"></PostIconLetterSolid>
          <figcaption>Solid Icon</figcaption>
        </figure>
        <figure>
          <PostIconLetter style={{ color: 'red' }} className="fs-2"></PostIconLetter>
          <figcaption>Colored Icon</figcaption>
        </figure>
        <figure>
          <PostIconLetter className="fs-3"></PostIconLetter>
          <figcaption>Sized Icon</figcaption>
        </figure>
        <figure>
          <PostIconExplosives flipH={true} className="fs-2"></PostIconExplosives>
          <figcaption>Flipped Horizontally</figcaption>
        </figure>
        <figure>
          <PostIconExplosives className="fs-2" flipV={true}></PostIconExplosives>
          <figcaption>Flipped Vertically</figcaption>
        </figure>
        <figure>
          <PostIconLetter className="fs-2" rotate={90}></PostIconLetter>
          <figcaption>Rotated</figcaption>
        </figure>
        <figure>
          <PostIconLetter className="fs-2" scale={1.5}></PostIconLetter>
          <figcaption>Scaled</figcaption>
        </figure>
        <figure>
          <PostIconLetter className="fs-2" animation={'spin'}></PostIconLetter>
          <figcaption>Spinning</figcaption>
        </figure>
      </div>

      <h2>Language Menu</h2>

      <h3>List</h3>

      <div className="d-flex gap-24">
        <div>
          <h4>Default</h4>
          <PostLanguageMenu
            variant="list"
            text-change-language="Change the language"
            text-current-language="The currently selected language is {name}."
          >
            <PostLanguageMenuItem url="/de" code="de" name="German">
              de
            </PostLanguageMenuItem>
            <PostLanguageMenuItem url="/fr" code="fr" name="French">
              fr
            </PostLanguageMenuItem>
            <PostLanguageMenuItem url="/en" active={true} code="en" name="English">
              en
            </PostLanguageMenuItem>
          </PostLanguageMenu>
        </div>

        <div>
          <h4>Client-side routing</h4>
          <PostLanguageMenu
            variant="list"
            text-change-language="Change the language"
            text-current-language="The currently selected language is {name}."
          >
            <PostLanguageMenuItem code="de" name="German">
              <Link href="/csr?lang=de" hrefLang="de" lang="de">
                de<span className="visually-hidden">German</span>
              </Link>
            </PostLanguageMenuItem>
            <PostLanguageMenuItem active={true} code="fr" name="French">
              <Link href="/csr?lang=fr" hrefLang="fr" lang="fr" aria-current="page">
                fr<span className="visually-hidden">French</span>
              </Link>
            </PostLanguageMenuItem>
            <PostLanguageMenuItem code="en" name="English">
              <Link href="/csr?lang=en" hrefLang="en" lang="en">
                en<span className="visually-hidden">English</span>
              </Link>
            </PostLanguageMenuItem>
          </PostLanguageMenu>
        </div>
      </div>

      <h3>Menu</h3>

      <div className="d-flex gap-24">
        <div>
          <h4>Default</h4>
          <PostLanguageMenu
            variant="menu"
            text-change-language="Change the language"
            text-current-language="The currently selected language is {name}."
          >
            <PostLanguageMenuItem url="/de" code="de" name="German">
              de
            </PostLanguageMenuItem>
            <PostLanguageMenuItem url="/fr" code="fr" name="French">
              fr
            </PostLanguageMenuItem>
            <PostLanguageMenuItem url="/en" active={true} code="en" name="English">
              en
            </PostLanguageMenuItem>
          </PostLanguageMenu>
        </div>

        <div>
          <h4>Client-side routing</h4>
          <PostLanguageMenu
            variant="menu"
            text-change-language="Change the language"
            text-current-language="The currently selected language is {name}."
          >
            <PostLanguageMenuItem code="de" name="German">
              <Link href="/csr?lang=de" hrefLang="de" lang="de">
                de<span className="visually-hidden">German</span>
              </Link>
            </PostLanguageMenuItem>
            <PostLanguageMenuItem code="fr" name="French">
              <Link href="/csr?lang=fr" hrefLang="fr" lang="fr">
                fr<span className="visually-hidden">French</span>
              </Link>
            </PostLanguageMenuItem>
            <PostLanguageMenuItem active={true} code="en" name="English">
              <Link href="/csr?lang=en" hrefLang="en" lang="en" aria-current="page">
                en<span className="visually-hidden">English</span>
              </Link>
            </PostLanguageMenuItem>
          </PostLanguageMenu>
        </div>
      </div>

      <h2>Linkarea</h2>
      <PostLinkarea>
        <div className="card">
          <div className="card-body">
            <h5>Titulum</h5>
            <p>Contentus momentus vero siteos et accusam iretea et justo.</p>
            <Link className="card-link" href="/csr">
              Ligilo teksto
            </Link>
          </div>
        </div>
      </PostLinkarea>

      <h2>Logo</h2>

      <div className="d-flex gap-40">
        <div>
          <h3 className="h5">Default</h3>
          <div className="h-80">
            <PostLogo url="/">Logo of the Post</PostLogo>
          </div>
        </div>

        <div>
          <h3 className="h5">Client-side routing</h3>
          <div className="h-80">
            <PostLogo>
              <Link href="/csr">Logo of the Post</Link>
            </PostLogo>
          </div>
        </div>
      </div>

      <h2>Menu</h2>
      {/* Throws Hydration Errors */}
      <PostMenuTrigger for="menu-one">
        <button className="btn btn-primary">Menu button</button>
      </PostMenuTrigger>
      <PostMenu id="menu-one" label="Menu">
        <PostMenuItem>
          <button>Example 1</button>
        </PostMenuItem>
        <PostMenuItem>
          <a href="#test">Example 2</a>
          <PostMenuItem>
            <div>Example 3</div>
          </PostMenuItem>
        </PostMenuItem>
      </PostMenu>

      <h2>Number Input</h2>
      <PostNumberInput className="form-floating">
        <input type="number" id="quantity" className="form-control" placeholder="" />
        <label htmlFor="quantity">Quantity</label>
      </PostNumberInput>

      <h2>Pagination</h2>
      <PostPagination
        page={1}
        pageSize={10}
        collectionSize={100}
        label="Pagination"
        textPrevious="Previous page"
        textNext="Next page"
        textPage="Page"
        textFirst="First page"
        textLast="Last page"
      />

      <h2>Popover</h2>
      <PostPopoverTrigger for="popover-one">
        {/* The aria-expanded attribute need to be defined on the trigger already, otherwise nextjs will report a hydration error */}
        <button className="btn btn-secondary btn-large">Click here to see a popover</button>
      </PostPopoverTrigger>
      <PostPopover
        className="palette palette-alternate"
        id="popover-one"
        placement="top"
        textClose="Close"
        arrow={true}
      >
        <h2 className="h6">Optional title</h2>
        <p className="mb-0">
          A longer message that needs more time to read. <a href="#test">Links</a> are also
          possible.
        </p>
      </PostPopover>

      <h2>Progressbar</h2>
      <div className="progressbar">
        <p
          className="progressbar-label"
          id="progressbar-label-a1b2c3d4-e5f6-7890-abcd-ef1234567890--default"
        >
          Loading packages
        </p>
        <p className="progressbar-value">11 of 17</p>
        <PostProgressbar
          value={11}
          min={0}
          max={17}
          aria-valuetext="11 of 17"
          aria-labelledby="progressbar-label-a1b2c3d4-e5f6-7890-abcd-ef1234567890--default"
        ></PostProgressbar>
      </div>

      <h2>Rating</h2>
      <PostRating label="Rating"></PostRating>

      <h2>Stepper</h2>
      <PostStepper
        textCompletedStep="Completed step"
        textCurrentStep="Current step"
        textStepNumber="Step {number}:"
        currentIndex={1}
      >
        <PostStepperItem> Step 1 </PostStepperItem>
        <PostStepperItem> Step 2 </PostStepperItem>
        <PostStepperItem> Step 3 </PostStepperItem>
        <PostStepperItem> Step 4 </PostStepperItem>
      </PostStepper>

      <h2>Tabs - Panel Variant</h2>

      <PostTabs>
        <PostTabItem name="unua">Unua langeto</PostTabItem>
        <PostTabItem name="dua">Dua langeto</PostTabItem>
        <PostTabItem name="tria">Tria langeto</PostTabItem>

        <PostTabPanel for="unua">
          Jen la enhavo de la unua langeto. Defaŭlte ĝi montriĝas komence.
        </PostTabPanel>
        <PostTabPanel for="dua">
          Jen la enhavo de la dua langeto. Defaŭlte ĝi estas kaŝita komence.
        </PostTabPanel>
        <PostTabPanel for="tria">
          Jen la enhavo de la tria langeto. Defaŭlte ĝi ankaŭ estas kaŝita komence.
        </PostTabPanel>
      </PostTabs>

      <h2>Tabs - Panel Variant (with id)</h2>

      <PostTabs id="tabs-with-id">
        <PostTabItem name="one">One</PostTabItem>
        <PostTabItem name="two">Two</PostTabItem>

        <PostTabPanel for="one">Content of the first tab.</PostTabPanel>
        <PostTabPanel for="two">Content of the second tab.</PostTabPanel>
      </PostTabs>

      <h2>Tabs - Navigation Variant</h2>
      <div className="post-tabs-container">
        <PostTabs label="Tabs navigation">
          <PostTabItem name="nav-first">
            <a href="#first" aria-current="page">
              First
            </a>
          </PostTabItem>
          <PostTabItem name="nav-second">
            <a href="#second">Second</a>
          </PostTabItem>
          <PostTabItem name="nav-third">
            <a href="#third">Third</a>
          </PostTabItem>
        </PostTabs>
      </div>

      <h2>Toggle Button</h2>
      <PostTogglebutton className="btn btn-primary">
        <span data-showwhen="untoggled">Untoggled</span>
        <span data-showwhen="toggled">Toggled</span>
      </PostTogglebutton>

      <h2>Tooltip</h2>
      <PostTooltipTrigger for="tooltip-one">
        {/* The aria-describedby attribute need to be defined on the button already, otherwise we'll get a hydration error */}
        <button className="btn btn-secondary btn-large" aria-describedby="tooltip-one">
          Button
        </button>
      </PostTooltipTrigger>
      <PostTooltip id="tooltip-one" className="palette palette-accent" placement="top">
        Hi there 👋
      </PostTooltip>

      <PostTooltipTrigger>
        {/* Same here, but the attribute stays empty because the tooltip is linked as an element */}
        <button className="btn btn-secondary btn-large" aria-describedby="">
          Button with a wrapped tooltip
        </button>
        <PostTooltip className="palette palette-accent" placement="top">
          Hi there 👋
        </PostTooltip>
      </PostTooltipTrigger>
    </>,
    excludedComponents,
  );
}
