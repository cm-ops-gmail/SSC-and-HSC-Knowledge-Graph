// Additional Interactive Components

// Search and Filter Component
const SearchFilterPanel = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    level: 'all',      // 'all', 'SSC', 'HSC'
    difficulty: 'all', // 'all', 'basic', 'intermediate', 'advanced'
    paper: 'all',      // 'all', '1st', '2nd'
    language: 'both'   // 'english', 'bangla', 'both'
  });
  
  return (
    <div className="search-filter-panel">
      <input 
        type="text"
        placeholder="Search topics / বিষয় খুঁজুন..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          width: '100%',
          padding: '12px',
          borderRadius: '8px',
          border: '2px solid #e5e7eb',
          fontSize: '16px',
          marginBottom: '15px'
        }}
      />
      
      <div style={{display: 'grid', gap: '10px'}}>
        <select 
          value={filters.level}
          onChange={(e) => setFilters({...filters, level: e.target.value})}
          style={{padding: '8px', borderRadius: '6px'}}
        >
          <option value="all">All Levels / সকল স্তর</option>
          <option value="SSC">SSC (Class 9-10)</option>
          <option value="HSC">HSC (Class 11-12)</option>
        </select>
        
        <select 
          value={filters.difficulty}
          onChange={(e) => setFilters({...filters, difficulty: e.target.value})}
          style={{padding: '8px', borderRadius: '6px'}}
        >
          <option value="all">All Difficulty / সকল অসুবিধা</option>
          <option value="basic">Basic / মৌলিক</option>
          <option value="intermediate">Intermediate / মধ্যবর্তী</option>
          <option value="advanced">Advanced / উন্নত</option>
        </select>
        
        <select 
          value={filters.paper}
          onChange={(e) => setFilters({...filters, paper: e.target.value})}
          style={{padding: '8px', borderRadius: '6px'}}
        >
          <option value="all">All Papers / সকল পত্র</option>
          <option value="1st">1st Paper / ১ম পত্র</option>
          <option value="2nd">2nd Paper / ২য় পত্র</option>
        </select>
      </div>
    </div>
  );
};

// Progress Tracker Component
const ProgressTracker = ({ userId }) => {
  const [progress, setProgress] = useState({
    ssc: { completed: 0, total: 14 },
    hsc_first: { completed: 0, total: 10 },
    hsc_second: { completed: 0, total: 10 }
  });
  
  const calculatePercentage = (level) => {
    return ((progress[level].completed / progress[level].total) * 100).toFixed(1);
  };
  
  return (
    <div style={{
      background: 'white',
      padding: '20px',
      borderRadius: '10px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    }}>
      <h3 style={{marginBottom: '15px'}}>
        Learning Progress / শেখার অগ্রগতি
      </h3>
      
      {Object.entries(progress).map(([level, data]) => (
        <div key={level} style={{marginBottom: '15px'}}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '5px',
            fontSize: '14px'
          }}>
            <span style={{fontWeight: 'bold'}}>
              {level === 'ssc' ? 'SSC' : level === 'hsc_first' ? 'HSC 1st Paper' : 'HSC 2nd Paper'}
            </span>
            <span>{calculatePercentage(level)}%</span>
          </div>
          
          <div style={{
            width: '100%',
            height: '10px',
            background: '#e5e7eb',
            borderRadius: '5px',
            overflow: 'hidden'
          }}>
            <div style={{
              width: `${calculatePercentage(level)}%`,
              height: '100%',
              background: level === 'ssc' ? '#3b82f6' : 
                         level === 'hsc_first' ? '#10b981' : '#8b5cf6',
              transition: 'width 0.3s ease'
            }}></div>
          </div>
          
          <div style={{
            fontSize: '12px',
            color: '#6b7280',
            marginTop: '3px'
          }}>
            {data.completed} / {data.total} chapters completed
          </div>
        </div>
      ))}
    </div>
  );
};

// Learning Path Visualization Component
const LearningPathVisualizer = ({ pathId, knowledgeGraph }) => {
  const path = knowledgeGraph.learningPaths[pathId];
  
  return (
    <div style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '25px',
      borderRadius: '12px',
      marginBottom: '20px'
    }}>
      <h3 style={{marginBottom: '10px'}}>
        {path.nameEnglish}
      </h3>
      <p style={{marginBottom: '15px', fontSize: '14px', opacity: 0.9}}>
        {path.nameBangla}
      </p>
      <p style={{marginBottom: '20px', fontSize: '13px'}}>
        {path.description.english}
      </p>
      
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '10px',
        alignItems: 'center'
      }}>
        {path.nodes.map((nodeId, index) => (
          <React.Fragment key={nodeId}>
            <div style={{
              background: 'rgba(255,255,255,0.2)',
              padding: '8px 15px',
              borderRadius: '20px',
              fontSize: '13px',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.3)'
            }}>
              Step {index + 1}
            </div>
            {index < path.nodes.length - 1 && (
              <span style={{fontSize: '20px'}}>→</span>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

// Formula Quick Reference Component
const FormulaQuickReference = ({ topic }) => {
  const formulas = topic.content?.formulas || [];
  
  return (
    <div style={{
      position: 'fixed',
      bottom: 20,
      right: 20,
      width: '300px',
      maxHeight: '400px',
      overflow: 'auto',
      background: 'white',
      padding: '15px',
      borderRadius: '10px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      zIndex: 999
    }}>
      <h4 style={{marginBottom: '10px', color: '#1f2937'}}>
        Quick Formula Reference
      </h4>
      
      {formulas.map((formula, index) => (
        <div key={index} style={{
          marginBottom: '12px',
          padding: '10px',
          background: '#fef3c7',
          borderRadius: '6px',
          fontSize: '12px'
        }}>
          <div style={{fontWeight: 'bold', marginBottom: '5px', color: '#92400e'}}>
            {formula.name}
          </div>
          <div style={{
            fontFamily: 'monospace',
            fontSize: '14px',
            color: '#78350f',
            textAlign: 'center',
            padding: '5px',
            background: 'white',
            borderRadius: '4px'
          }}>
            {formula.unicode}
          </div>
        </div>
      ))}
    </div>
  );
};

// Bookmark and Notes Component
const BookmarkNotesPanel = ({ userId, nodeId }) => {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [notes, setNotes] = useState('');
  
  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
    // Save to localStorage or backend
    localStorage.setItem(`bookmark_${userId}_${nodeId}`, JSON.stringify(!isBookmarked));
  };
  
  const handleSaveNotes = () => {
    // Save notes to localStorage or backend
    localStorage.setItem(`notes_${userId}_${nodeId}`, notes);
    alert('Notes saved! / নোট সংরক্ষিত!');
  };
  
  return (
    <div style={{
      marginTop: '20px',
      padding: '15px',
      background: '#f9fafb',
      borderRadius: '8px'
    }}>
      <div style={{marginBottom: '15px'}}>
        <button 
          onClick={handleBookmark}
          style={{
            padding: '8px 16px',
            background: isBookmarked ? '#fbbf24' : '#e5e7eb',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: 'bold',
            color: isBookmarked ? '#78350f' : '#4b5563'
          }}
        >
          {isBookmarked ? '★ Bookmarked / চিহ্নিত' : '☆ Bookmark / চিহ্নিত করুন'}
        </button>
      </div>
      
      <div>
        <label style={{
          display: 'block',
          marginBottom: '8px',
          fontSize: '14px',
          fontWeight: 'bold',
          color: '#374151'
        }}>
          Personal Notes / ব্যক্তিগত নোট:
        </label>
        <textarea 
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Write your notes here... / এখানে আপনার নোট লিখুন..."
          style={{
            width: '100%',
            minHeight: '100px',
            padding: '10px',
            borderRadius: '6px',
            border: '1px solid #d1d5db',
            fontSize: '13px',
            fontFamily: 'inherit'
          }}
        />
        <button 
          onClick={handleSaveNotes}
          style={{
            marginTop: '8px',
            padding: '8px 16px',
            background: '#3b82f6',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: 'bold'
          }}
        >
          Save Notes / নোট সংরক্ষণ করুন
        </button>
      </div>
    </div>
  );
};