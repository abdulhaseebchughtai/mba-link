import { Plugin, PluginCategory } from '../../types';

type PluginSeed = {
  id: string;
  name: string;
  shortDescription: string;
  description: string;
  category: PluginCategory;
  isFree: boolean;
  features?: string[];
};

export function createPlugin(seed: PluginSeed): Plugin {
  return {
    features: seed.features ?? ['Core functionality', 'PowerSchool integration'],
    ...seed,
  };
}
