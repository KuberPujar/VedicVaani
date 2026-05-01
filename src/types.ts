export type Language = 'en' | 'hi' | 'sa' | 'kn' | 'te' | 'ta' | 'ml';

export interface Category {
  id: string;
  name: { [key in Language]?: string } & { en: string };
  description: { [key in Language]?: string } & { en: string };
  icon: string;
}

export interface VedicText {
  id: string;
  categoryId: string;
  title: { [key in Language]?: string } & { en: string };
  summary: { [key in Language]?: string } & { en: string };
  items?: string[] | { [key in Language]?: string[] }; // Support for localized chapter names
}
