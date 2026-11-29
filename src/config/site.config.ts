const DEFAULT_URL = 'https://inspire-wellbeing.org';

function toOrigin(value: string | undefined): string {
  try {
    return value ? new URL(value).origin : DEFAULT_URL;
  } catch {
    return DEFAULT_URL;
  }
}

export const siteUrl = toOrigin(process.env.SITE_URL);
/** Search engines stay blocked until the owner approves the launch. */
export const siteIndexable = process.env.SITE_INDEXABLE === 'true';
