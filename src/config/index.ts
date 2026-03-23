import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';

const CONFIG_DIR = path.join(os.homedir(), '.gita');
const CONFIG_FILE = path.join(CONFIG_DIR, 'config.json');

export interface GitAIConfig {
  aiModel?: string;
  aiApiKey?: string;
  language?: string;
  conventionalCommits?: boolean;
  editor?: string;
}

/**
 * Load configuration from file
 */
export async function loadConfig(): Promise<GitAIConfig> {
  try {
    if (fs.existsSync(CONFIG_FILE)) {
      const data = fs.readFileSync(CONFIG_FILE, 'utf-8');
      return JSON.parse(data);
    }
  } catch (error) {
    // Return defaults if file doesn't exist or is invalid
  }
  
  return {
    aiModel: 'gpt-3.5-turbo',
    language: 'en',
    conventionalCommits: true,
  };
}

/**
 * Save configuration to file
 */
export async function saveConfig(config: GitAIConfig): Promise<void> {
  // Create config directory if it doesn't exist
  if (!fs.existsSync(CONFIG_DIR)) {
    fs.mkdirSync(CONFIG_DIR, { recursive: true });
  }
  
  fs.writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2));
}

/**
 * Get a specific config value
 */
export async function getConfig(key: keyof GitAIConfig): Promise<any> {
  const config = await loadConfig();
  return config[key];
}

/**
 * Set a specific config value
 */
export async function setConfig(key: keyof GitAIConfig, value: any): Promise<void> {
  const config = await loadConfig();
  config[key] = value;
  await saveConfig(config);
}

/**
 * Get config file path
 */
export function getConfigPath(): string {
  return CONFIG_FILE;
}
