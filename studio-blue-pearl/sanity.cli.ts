import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'qzjtd5z5',
    dataset: 'bluepearl'
  },
  deployment: {
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/cli#auto-updates
     */
    appId: 'sf6bzncg3w47dhvkqoiga4ad', 
    autoUpdates: true,
  }
})
