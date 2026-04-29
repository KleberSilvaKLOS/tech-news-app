interface NewsProps{
  title: string;
  category: string;
  excerpt: string;
}

export function NewsCard({ title, category, excerpt}: NewsProps) {
  return (
    <article style={{
      border: '1px solid #333',
      borderRadius: '8px',
      padding: '1.5rem',
      backgroundColor: '#242424',
      transition: 'transform 0.2s'
      cursor: 'pointer'
    }}>
      <span style={{ color: '#646cff', fontSize: '0.8rem', fontWeight: 'bold', textTransform: 'uppercase' }}>
        {category}
      </span>
  )