module.exports = {
  "stories": ["../projects/mcb-web-ui/src/lib/**/*.stories.@(js|jsx|ts|tsx)"],
  "addons": ["@storybook/addon-links", "@storybook/addon-essentials", "@invisionapp/dsm-storybook", "@storybook/addon-docs"],
  "framework": "@storybook/angular",
  "staticDirs": ['../projects/mcb-web-ui/'],
  "angularOptions": {
    "legacyRendering": false
  },
  "core": {
    "builder": "webpack5"
  }
};