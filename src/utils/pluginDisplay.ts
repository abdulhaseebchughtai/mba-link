import { Plugin } from '../types';
import {
  FREE_PLUGIN_COPY,
  FREE_PLUGIN_DISPLAY_NAMES,
  FREE_PLUGIN_ICONS,
} from '../constants/freePluginsContent';
import { PLUGIN_ICONS, WEBSITE_PLUGIN_COPY } from '../constants/websiteContent';
import { Ionicons } from '@expo/vector-icons';

export interface PluginDisplayInfo {
  displayName: string;
  description: string;
  iconName: keyof typeof Ionicons.glyphMap;
}

export function getPluginDisplayInfo(plugin: Plugin): PluginDisplayInfo {
  const iconName =
    (plugin.isFree ? FREE_PLUGIN_ICONS[plugin.id] : undefined) ??
    PLUGIN_ICONS[plugin.id] ??
    'extension-puzzle-outline';

  const description =
    (plugin.isFree ? FREE_PLUGIN_COPY[plugin.id] : undefined) ??
    WEBSITE_PLUGIN_COPY[plugin.id] ??
    plugin.description;

  const displayName = FREE_PLUGIN_DISPLAY_NAMES[plugin.id] ?? plugin.name;

  return { displayName, description, iconName };
}
