import { Header } from "./components/Header";
import { NewsCard } from "./components/NewsCard";

const MOCK_NEWS = [
  { id: 1, category: 'Software', title: 'O impacto do TypeScript em 2026', excerpt: 'Como a tipagem estática mudou o desenvolvimento web moderno.'},
  { id: 2, category: 'Hardware', title: 'Novos processadores e performance', excerpt: 'O que esperar da nova geração de chips para servidores.' },
  { id: 3, category: 'DevOps', title: 'Docker e Kubernetes no dia a dia', excerpt: 'Dicas práticas para gerenciar seus containers de forma eficiente.' },
];

function App() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#1a1a1a', color: '#fff'}}>
      <Header />
      
      <main style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ marginBottom: '2rem', borderBottom: '2px solid #646cff', display: 'inline-block' }}>
          Últimas Notícias
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem'
        }}>
          {MOCK_NEWS.map(news => (
            <NewsCard
              key={news.id}
              category={news.category}
              title={news.title}
              excerpt={news.excerpt}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
 
export default App;   