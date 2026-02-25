import { themes } from '@storybook/theming';
import { addons } from '@storybook/addons';

addons.setConfig({
  theme: {
    ...themes.dark,
    brandImage: './icon.svg',
    brandTitle: 'Ananta Verma Components',
    brandUrl: 'https://github.com/ananta-01verma',
  },
});
