/*Creating & Using Context
Your task is to add a "theming" feature to a demo app you're given by a colleague. This "theming" feature should be implemented with help of React's Context API.

Your main goal is to ensure that the "Toggle Theme" button in the Header component triggers a (to-be-added) toggleTheme() function exposed through context.

The context value should be dynamic and managed inside the ThemeContextProvider.js file. The current theme mode should be managed as a value that's either  'light' or 'dark' and exposed via a theme property on the overall context object.

The context object should also expose the above-mentioned toggleTheme() method that changes the theme property's value ('light' <-> 'dark').

The Header component needs access to the context to call the toggleTheme() method, the Page component will need access to apply a the CSS class 'light' (for theme === 'light') or the class 'dark' (theme === 'dark') to the <div id="app">.

In the end, the app should look like this if the theme was not changed or switched multiple times (i.e., 'light' mode):


And it should look like this, if theme was toggled to 'dark':

Important: In this Udemy exercise workspace, any React Hooks (and other React functions!) must be accessed directly on the imported React object (import React from 'react') - for example: React.useState().*/

//app.js

/*import Page from './Page';
import ThemeContextProvider from './ThemeContextProvider';

function App() {
  return (
    <ThemeContextProvider>
      <Page />
    </ThemeContextProvider>
  );
}

export default App;*/

//page.js

import React from 'react';
import Header from './Header';
import { ThemeContext } from './ThemeContextProvider';

export default function Page() {
  const ctx = React.useContext(ThemeContext);

  return (
    <div id="app" className={ctx.theme}>
      <Header />

      <article>
        <h2>React Course</h2>
        <p>
          A course that teaches you React from the ground up and in great depth!
        </p>
      </article>
    </div>
  );
}

//themecontextprovider.js

import React from 'react';

export const ThemeContext = React.createContext({
  theme: 'light',
  toggleTheme: () => {},
});

export default function ThemeContextProvider({ children }) {
  const [theme, setTheme] = React.useState('light');

  function toggleTheme() {
    setTheme((prevTheme) =>
      prevTheme === 'light' ? 'dark' : 'light'
    );
  }

  const ctxValue = {
    theme: theme,
    toggleTheme: toggleTheme,
  };

  return (
    <ThemeContext.Provider value={ctxValue}>
      {children}
    </ThemeContext.Provider>
  );
}

header.js

import React from 'react';
import { ThemeContext } from './ThemeContextProvider';

export default function Header() {
  const ctx = React.useContext(ThemeContext);

  return (
    <header>
      <h1>Demo Website</h1>
      <button onClick={ctx.toggleTheme}>Toggle Theme</button>
    </header>
  );
}
