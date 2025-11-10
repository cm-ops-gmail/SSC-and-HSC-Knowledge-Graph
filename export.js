// Main App Integration
const App = () => {
  return (
    <div className="app-container">
      <header style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '20px',
        textAlign: 'center'
      }}>
        <h1 style={{margin: 0, fontSize: '28px'}}>
          Bangladesh Higher Math Knowledge Graph
        </h1>
        <p style={{margin: '10px 0 0 0', fontSize: '16px'}}>
          উচ্চতর গণিত জ্ঞান গ্রাফ - বাংলাদেশ জাতীয় পাঠ্যক্রম
        </p>
      </header>
      
      <div style={{display: 'flex', minHeight: 'calc(100vh - 80px)'}}>
        <aside style={{width: '300px', background: '#f9fafb', padding: '20px'}}>
          <SearchFilterPanel />
          <ProgressTracker userId="user123" />
        </aside>
        
        <main style={{flex: 1, padding: '20px'}}>
          <MathKnowledgeGraph />
        </main>
      </div>
    </div>
  );
};

export default App;