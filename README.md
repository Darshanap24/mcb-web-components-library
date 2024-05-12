# MCB Web Components Library 
The project is built to support our teams of designers and developers across MCB in creating best in class digital products and experiences.

Invision Design System - https://mcb.invisionapp.com/dsm/the-mauritius-commercial-bank-ltd/mcb-web
# Getting Started

1.	Installation process

- Go to Azure Artifacts and click on the npm named as "mcb-web-ui". 
- Click on "Connect to feed" button and select the npm feed from the list.
- If you are using Azure Artifacts for first time on your machine follow these steps, or else skip this step. 
    - Click on Get tools
    - Download Node.js and npm by clicking on the link and following the steps given.
    - Run the given command in your command prompt.
- Add a .npmrc file in your project, in the same directory as your package.json resides (root folder).
- Add the following commands in your .npmrc file


registry=https://mcb-digitalfactory.pkgs.visualstudio.com/ee1da222-52e3-4757-a184-d87171a5d56b/_packaging/mcb-web-components/npm/registry/ 

always-auth=true                   

- Run vsts-npm-auth to get an Azure Artifacts token added to your user-level .npmrc file
  *Command* ==> vsts-npm-auth -config .npmrc
- Go back to npm feed and copy the npm install command. Run the command in your project to install the library.

2.	Assets configurations

- Copy the following lines of code in angular.json file of your project inside assets array 
 
    "assets" : [
                {   
                    "glob": "**/*",
                    "input": "node_modules/mcb-web-ui/assets",
                    "output": "./assets"
                }
            ]
- Copy the following lines of code in angular.json of your project to include css files from the library

    "styles": [
              "./node_modules/mcb-web-ui/dsm-token/dsm-styles.scss"
            ],

3.	Component usage

- Import "McbWebUiModule" in your app.module.ts file 
- Go to DSM Invision > MCB Web > Components
- Search for the component you wish to use 
- Go to Angular tab of the selected component > Docs tab from the storybook canvas > Click on "Show code" button at the bottom-right corner of the canvas.
- Copy the selectors of the component and use it your project. 

**********************************************************************************************************