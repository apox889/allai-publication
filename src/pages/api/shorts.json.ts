import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async () => {
  try {
    const allNews = await getCollection('news');
    
    // Sort by publication date descending
    const sorted = allNews.sort(
      (a, b) => new Date(b.data.published_at).getTime() - new Date(a.data.published_at).getTime()
    );

    const shorts = sorted.map((item) => {
      // Resolve image url
      let imageUrl = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80';
      if (item.data.image) {
        if (typeof item.data.image === 'string') {
          imageUrl = item.data.image;
        } else if (item.data.image.url) {
          imageUrl = item.data.image.url;
        }
      }

      // Format clean relative or absolute image path
      if (imageUrl.startsWith('/')) {
        imageUrl = `https://allai.news${imageUrl}`;
      }

      return {
        id: item.id,
        slug: item.id.replace(/\.(md|mdx)$/, ''),
        title: item.data.title,
        published_at: item.data.published_at,
        category: item.data.category,
        author_slug: item.data.author_slug,
        what_actually_changed: item.data.what_actually_changed,
        key_takeaways: item.data.key_takeaways || [],
        artifacts: item.data.artifacts || [],
        image: imageUrl,
        original_reporting: item.data.original_reporting,
        is_sponsored: item.data.is_sponsored || false,
        sponsor_name: item.data.sponsor_name || '',
        article_url: `https://allai.news/news/${item.id.replace(/\.(md|mdx)$/, '')}`,
      };
    });

    return new Response(JSON.stringify({ status: 'ok', count: shorts.length, data: shorts }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, max-age=300, s-maxage=600',
        'Access-Control-Allow-Origin': '*',
      },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ status: 'error', message: (error as Error).message }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
