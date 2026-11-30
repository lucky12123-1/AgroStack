export interface SeoProps {
  title: string;
  description: string;
  path?: string;
}

export function getSeoProps(title: string, description: string, path = '/'): SeoProps {
  return { title, description, path };
}
