import { defineRecipe } from '../recipe.mjs'
import { skillsAdd } from '../recipe-helpers.mjs'
export default defineRecipe({
  id: 'skill.multica-ai-karpathy', category: 'skill', label: 'Karpathy guidelines', group: '__flow',
  note: 'item.skill.multica-ai-karpathy.note',
  ...skillsAdd({ source: 'https://github.com/multica-ai/andrej-karpathy-skills', skill: 'karpathy-guidelines' }),
})
