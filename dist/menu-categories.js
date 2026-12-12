import {TEMPLATES} from './data.js';
export const MENU_CATEGORIES=[['all','全部'],['dumbbell','啞鈴'],['bike','有氧'],['guy','蓋伊'],['roll','滾輪放鬆']];
export function menuIds(category='all',level='start'){return Object.keys(TEMPLATES).filter(id=>{const t=TEMPLATES[id];if(t.legacy)return false;if(t.type==='strength'&&t.series!=='guy'&&!t.optional&&t.level!==level)return false;if(category==='guy')return t.series==='guy';if(category==='dumbbell')return t.gear==='dumbbell'&&t.series!=='guy';if(category==='bike'||category==='roll')return t.type===category;return true;});}
