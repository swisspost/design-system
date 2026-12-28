import {
  PostAccordion,
  PostAccordionItem,
  PostLanguageMenu,
  PostLanguageMenuItem,
} from '@swisspost/design-system-components-react/server';

// Every component wrapper is a separate render call, so identical components get the same hydration ids.
// This page has no header on purpose: a React hydration error would re-render the page on the client
// and the Stencil hydration of the server-rendered components would not run at all.
// `/ssr` can't replace this page yet: only non-shadow components with slots show the id bug,
// and these (`post-language-menu-item`, `post-menu-item`) still cause hydration errors there.
function Accordion() {
  return (
    <PostAccordion headingLevel={2}>
      {[1, 2, 3].map(index => (
        <PostAccordionItem key={index}>
          <span slot="header">Titulum {index}</span>
          <p>Contentus momentus vero siteos et accusam iretea et justo.</p>
        </PostAccordionItem>
      ))}
    </PostAccordion>
  );
}

function LanguageMenu() {
  return (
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
  );
}

export default function SsrIds() {
  return (
    <main className="container">
      <h1>SSR hydration ids</h1>
      <Accordion />
      <Accordion />
      <LanguageMenu />
      <LanguageMenu />
    </main>
  );
}
