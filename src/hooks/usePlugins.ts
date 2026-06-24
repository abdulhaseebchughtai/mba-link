import { useQuery } from '@tanstack/react-query';
import { PLUGINS } from '../data/mockData';
import { FEATURED_PLUGIN_IDS } from '../constants/featuredPlugins';
import { Plugin } from '../types';

export function usePlugins() {
  return useQuery({
    queryKey: ['plugins'],
    queryFn: (): Promise<Plugin[]> => Promise.resolve(PLUGINS),
  });
}

export function useFeaturedPlugins() {
  return useQuery({
    queryKey: ['plugins', 'featured'],
    queryFn: (): Promise<Plugin[]> =>
      Promise.resolve(PLUGINS.filter((plugin) => FEATURED_PLUGIN_IDS.includes(plugin.id))),
  });
}

export function usePlugin(id: string) {
  return useQuery({
    queryKey: ['plugin', id],
    queryFn: (): Promise<Plugin | undefined> => Promise.resolve(PLUGINS.find((plugin) => plugin.id === id)),
    enabled: !!id,
  });
}
