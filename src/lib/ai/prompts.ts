export const prompts = {
  blogFull: (keyword: string) => `
You are an expert content writer for an American Mahjong B2B manufacturer.
Write a complete SEO-optimized blog post for the keyword: "${keyword}"

Return ONLY valid JSON in this exact structure:
{
  "seo_title": "...",
  "seo_description": "...(150-160 chars)",
  "slug": "...(url-friendly)",
  "outline": ["H2 title 1", "H2 title 2", "..."],
  "content": "...(full markdown, 1200-1500 words)",
  "faq": [
    {"question": "...", "answer": "..."},
    ...5 items
  ]
}

Guidelines:
- Target B2B buyers: retailers, distributors, Amazon sellers
- Mention custom OEM/ODM manufacturing naturally
- Include internal link placeholders as [LINK: /products/american-mahjong-sets]
- Tone: professional, authoritative, helpful
`,

  productDescription: (productName: string, collection: string) => `
Write product copy for an American Mahjong manufacturer.
Product: "${productName}"
Collection: "${collection}"

Return ONLY valid JSON:
{
  "short_description": "...(50-80 words)",
  "long_description": "...(200-300 words, markdown)",
  "seo_title": "...",
  "seo_description": "...(150-160 chars)",
  "faq": [
    {"question": "...", "answer": "..."},
    ...3 items
  ]
}
`,

  collectionStory: (collectionName: string) => `
Create a brand collection story for an American Mahjong product line.
Collection name: "${collectionName}"

Return ONLY valid JSON:
{
  "story": "...(150-200 words, evocative brand narrative)",
  "hero_copy": "...(tagline, under 12 words)",
  "description": "...(80-120 words, for product listing page)",
  "color_palette": ["#hex1", "#hex2", "#hex3"],
  "seo_title": "...",
  "seo_description": "..."
}
`,
};