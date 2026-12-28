import { neostandard } from 'neostandard'

export default [
  { ignores: ['**/node_modules/**', 'src/contexts/contexts.js'] },
  ...neostandard({ env: ['node', 'mocha'] })
]
