import { useQuery } from '@tanstack/react-query';
import { PLUGINS } from '../data/mockData';
import { FREE_PLUGIN_ORDER } from '../constants/freePluginsContent';
import { Plugin } from '../types';

export function useFreePlugins() {
  return useQuery({
    queryKey: ['plugins', 'free'],
    queryFn: (): Promise<Plugin[]> => {
      const freePluginMap = new Map(PLUGINS.filter((plugin) => plugin.isFree).map((plugin) => [plugin.id, plugin]));
      return Promise.resolve(
        FREE_PLUGIN_ORDER.map((id) => freePluginMap.get(id)).filter(Boolean) as Plugin[],
      );
    },
  });
}
