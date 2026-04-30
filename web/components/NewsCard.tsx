// PT-BR: Componente de cartão de notícia para exibir informações sobre uma notícia, incluindo título, categoria e um breve resumo. O cartão é estilizado para se destacar visualmente e inclui um link para ler mais detalhes sobre a notícia.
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
      transition: 'transform 0.2s',
      cursor: 'pointer'
    }}>
      <span style={{ color: '#646cff', fontSize: '0.8rem', fontWeight: 'bold', textTransform: 'uppercase' }}>
        {category}
      </span>
      <h3 style={{ margin: '0.5rem 0', color: '#fff' }}>{title}</h3>
      <p style={{ color: '#ccc', fontSize: '0.9rem', lineHeight: '1.5' }}>
        {excerpt}
      </p>
      <a href="#" style={{ color: '#g4gcff', textDecoration: 'none', fontWeight: '500'}}>Ler mais &gt;</a>
    </article>
  );
}