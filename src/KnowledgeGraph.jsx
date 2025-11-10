import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import sscKnowledgeGraph from './data/sscKG';
import hscKnowledgeGraph from './data/hscKG';

const MathKnowledgeGraph = () => {
  const svgRef = useRef();
  const [selectedNode, setSelectedNode] = useState(null);
  const [highlightedNodes, setHighlightedNodes] = useState(new Set());
  const [language, setLanguage] = useState('english');
  const [dataSource, setDataSource] = useState('both');
  const [selectedChapter, setSelectedChapter] = useState('all');
  const [showLabels, setShowLabels] = useState(true);
  
  const difficultyColors = {
    basic: '#10b981',
    intermediate: '#f59e0b',
    advanced: '#ef4444'
  };

  useEffect(() => {
    createVisualization();
  }, [language, dataSource, selectedChapter, showLabels]);

  const parseKnowledgeGraph = (graphData) => {
    const nodes = [];
    const links = [];
    const nodeIds = new Set();

    // First pass: collect all node IDs
    Object.entries(graphData).forEach(([chapterId, chapter]) => {
      nodeIds.add(chapter.id);
      chapter.topics?.forEach((topic) => {
        nodeIds.add(topic.id);
      });
    });

    // Second pass: create nodes and valid links
    Object.entries(graphData).forEach(([chapterId, chapter]) => {
      // Filter by selected chapter if needed
      if (selectedChapter !== 'all' && chapter.id !== selectedChapter) {
        return;
      }

      const chapterNode = {
        id: chapter.id,
        titleEnglish: chapter.titleEnglish,
        titleBangla: chapter.titleBangla,
        level: chapter.level,
        difficulty: chapter.difficulty,
        nodeType: 'chapter',
        size: 45,
        content: chapter,
        connections: {
          nextTopics: chapter.topics?.map(t => t.id) || [],
          prerequisites: [],
          relatedTopics: []
        }
      };
      
      nodes.push(chapterNode);

      chapter.topics?.forEach((topic, topicIndex) => {
        const topicNode = {
          id: topic.id,
          titleEnglish: topic.titleEnglish,
          titleBangla: topic.titleBangla,
          level: chapter.level,
          difficulty: chapter.difficulty,
          nodeType: 'topic',
          size: 35,
          content: topic.content,
          connections: topic.connections || {
            prerequisites: [chapter.id],
            nextTopics: [],
            relatedTopics: []
          }
        };

        nodes.push(topicNode);

        links.push({
          source: chapter.id,
          target: topic.id,
          type: 'nextTopic'
        });

        if (topic.connections?.prerequisites) {
          topic.connections.prerequisites.forEach(prereqId => {
            if (nodeIds.has(prereqId) && (selectedChapter === 'all' || nodes.find(n => n.id === prereqId))) {
              links.push({
                source: prereqId,
                target: topic.id,
                type: 'prerequisite'
              });
            }
          });
        }

        if (topic.connections?.nextTopics) {
          topic.connections.nextTopics.forEach(nextId => {
            if (nodeIds.has(nextId) && (selectedChapter === 'all' || nodes.find(n => n.id === nextId))) {
              links.push({
                source: topic.id,
                target: nextId,
                type: 'nextTopic'
              });
            }
          });
        }

        if (topic.connections?.relatedTopics) {
          topic.connections.relatedTopics.forEach(relatedId => {
            if (nodeIds.has(relatedId) && (selectedChapter === 'all' || nodes.find(n => n.id === relatedId))) {
              links.push({
                source: topic.id,
                target: relatedId,
                type: 'related'
              });
            }
          });
        }
      });
    });

    return { nodes, links };
  };

  const getAvailableChapters = () => {
    let graphData = {};
    if (dataSource === 'ssc') {
      graphData = sscKnowledgeGraph;
    } else if (dataSource === 'hsc') {
      graphData = hscKnowledgeGraph;
    } else {
      graphData = { ...sscKnowledgeGraph, ...hscKnowledgeGraph };
    }

    return Object.values(graphData).map(chapter => ({
      id: chapter.id,
      title: language === 'bangla' ? chapter.titleBangla : chapter.titleEnglish,
      level: chapter.level
    }));
  };

  const createVisualization = () => {
    const width = window.innerWidth;
    const height = window.innerHeight;
    
    d3.select(svgRef.current).selectAll('*').remove();
    
    const svg = d3.select(svgRef.current)
      .attr('width', width)
      .attr('height', height)
      .call(d3.zoom()
        .scaleExtent([0.3, 4])
        .on('zoom', (event) => {
          g.attr('transform', event.transform);
        }));
    
    const g = svg.append('g');
    
    let graphData = {};
    if (dataSource === 'ssc') {
      graphData = sscKnowledgeGraph;
    } else if (dataSource === 'hsc') {
      graphData = hscKnowledgeGraph;
    } else {
      graphData = { ...sscKnowledgeGraph, ...hscKnowledgeGraph };
    }

    const { nodes, links } = parseKnowledgeGraph(graphData);
    
    // Enhanced force simulation with better spacing
    const simulation = d3.forceSimulation(nodes)
      .force('link', d3.forceLink(links)
        .id(d => d.id)
        .distance(d => {
          if (d.type === 'prerequisite') return 200;
          if (d.type === 'corequisite') return 150;
          if (d.type === 'nextTopic') return 180;
          return 150;
        })
        .strength(0.5))
      .force('charge', d3.forceManyBody().strength(-500))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collision', d3.forceCollide().radius(80))
      .force('x', d3.forceX(width / 2).strength(0.05))
      .force('y', d3.forceY(height / 2).strength(0.05));
    
    svg.append('defs').selectAll('marker')
      .data(['prerequisite', 'nextTopic', 'related', 'application'])
      .enter().append('marker')
      .attr('id', d => `arrow-${d}`)
      .attr('viewBox', '0 -5 10 10')
      .attr('refX', 30)
      .attr('refY', 0)
      .attr('markerWidth', 8)
      .attr('markerHeight', 8)
      .attr('orient', 'auto')
      .append('path')
      .attr('d', 'M0,-5L10,0L0,5')
      .attr('fill', d => {
        if (d === 'prerequisite') return '#ef4444';
        if (d === 'nextTopic') return '#3b82f6';
        if (d === 'related') return '#8b5cf6';
        return '#10b981';
      });
    
    const link = g.append('g')
      .selectAll('line')
      .data(links)
      .enter().append('line')
      .attr('class', 'link')
      .attr('stroke', d => {
        if (d.type === 'prerequisite') return '#ef4444';
        if (d.type === 'nextTopic') return '#3b82f6';
        if (d.type === 'related') return '#8b5cf6';
        return '#10b981';
      })
      .attr('stroke-width', 3)
      .attr('stroke-opacity', 0.6)
      .attr('marker-end', d => `url(#arrow-${d.type})`);
    
    const node = g.append('g')
      .selectAll('g')
      .data(nodes)
      .enter().append('g')
      .attr('class', 'node')
      .style('cursor', 'pointer')
      .call(d3.drag()
        .on('start', dragstarted)
        .on('drag', dragged)
        .on('end', dragended))
      .on('click', (event, d) => handleNodeClick(event, d))
      .on('mouseover', (event, d) => handleMouseOver(event, d))
      .on('mouseout', (event, d) => handleMouseOut(event, d));
    
    node.each(function(d) {
      const nodeGroup = d3.select(this);
      const radius = d.size || 35;
      
      if (d.nodeType === 'chapter') {
        nodeGroup.append('circle')
          .attr('r', radius)
          .attr('fill', difficultyColors[d.difficulty])
          .attr('stroke', '#fff')
          .attr('stroke-width', 4)
          .attr('filter', 'drop-shadow(0 4px 6px rgba(0,0,0,0.3))');
      } else if (d.nodeType === 'topic') {
        nodeGroup.append('rect')
          .attr('width', radius * 1.6)
          .attr('height', radius * 1.6)
          .attr('x', -radius * 0.8)
          .attr('y', -radius * 0.8)
          .attr('rx', 8)
          .attr('fill', difficultyColors[d.difficulty])
          .attr('stroke', '#fff')
          .attr('stroke-width', 3)
          .attr('filter', 'drop-shadow(0 4px 6px rgba(0,0,0,0.3))');
      } else {
        nodeGroup.append('circle')
          .attr('r', radius)
          .attr('fill', difficultyColors[d.difficulty])
          .attr('stroke', '#fff')
          .attr('stroke-width', 3);
      }
    });
    
    // Enhanced labels
    if (showLabels) {
      node.append('text')
        .attr('dy', d => (d.size || 35) + 25)
        .attr('text-anchor', 'middle')
        .style('font-size', '13px')
        .style('font-weight', 'bold')
        .style('fill', '#fff')
        .style('pointer-events', 'none')
        .style('text-shadow', '1px 1px 3px rgba(0,0,0,0.8), -1px -1px 3px rgba(0,0,0,0.8)')
        .each(function(d) {
          const text = d3.select(this);
          const title = getNodeTitle(d);
          const words = title.split(' ');
          
          if (words.length > 3) {
            // Multi-line for long titles
            const midPoint = Math.ceil(words.length / 2);
            text.append('tspan')
              .attr('x', 0)
              .attr('dy', 0)
              .text(words.slice(0, midPoint).join(' '));
            text.append('tspan')
              .attr('x', 0)
              .attr('dy', '1.2em')
              .text(words.slice(midPoint).join(' '));
          } else {
            text.text(title);
          }
        });
    }
    
    // Icons
    node.append('text')
      .attr('class', 'node-icon')
      .attr('text-anchor', 'middle')
      .attr('dy', 8)
      .style('font-size', '24px')
      .style('pointer-events', 'none')
      .text(d => {
        if (d.nodeType === 'chapter') return '📚';
        if (d.nodeType === 'topic') return '📖';
        return '•';
      });
    
    simulation.on('tick', () => {
      link
        .attr('x1', d => d.source.x)
        .attr('y1', d => d.source.y)
        .attr('x2', d => d.target.x)
        .attr('y2', d => d.target.y);
      
      node.attr('transform', d => `translate(${d.x},${d.y})`);
    });
    
    function dragstarted(event, d) {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      d.fx = d.x;
      d.fy = d.y;
    }
    
    function dragged(event, d) {
      d.fx = event.x;
      d.fy = event.y;
    }
    
    function dragended(event, d) {
      if (!event.active) simulation.alphaTarget(0);
      d.fx = null;
      d.fy = null;
    }
  };
  
  const getNodeTitle = (node) => {
    if (language === 'english') return node.titleEnglish;
    if (language === 'bangla') return node.titleBangla;
    return node.titleEnglish;
  };
  
  const handleNodeClick = (event, node) => {
    event.stopPropagation();
    setSelectedNode(node);
    
    const connected = new Set();
    connected.add(node.id);
    
    if (node.connections?.prerequisites) {
      node.connections.prerequisites.forEach(id => connected.add(id));
    }
    if (node.connections?.nextTopics) {
      node.connections.nextTopics.forEach(id => connected.add(id));
    }
    if (node.connections?.relatedTopics) {
      node.connections.relatedTopics.forEach(id => connected.add(id));
    }
    
    setHighlightedNodes(connected);
  };
  
  const handleMouseOver = (event, node) => {
    d3.select(event.currentTarget)
      .transition()
      .duration(200)
      .attr('transform', function() {
        const current = d3.select(this).attr('transform');
        const match = current.match(/translate\(([^,]+),([^)]+)\)/);
        if (match) {
          return `translate(${match[1]},${match[2]}) scale(1.3)`;
        }
        return current;
      });
  };
  
  const handleMouseOut = (event, node) => {
    d3.select(event.currentTarget)
      .transition()
      .duration(200)
      .attr('transform', function() {
        const current = d3.select(this).attr('transform');
        const match = current.match(/translate\(([^,]+),([^)]+)\)/);
        if (match) {
          return `translate(${match[1]},${match[2]})`;
        }
        return current;
      });
  };

  const chapters = getAvailableChapters();

  return (
    <div className="knowledge-graph-container" style={{position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden'}}>
      {/* Enhanced Control Panel */}
      <div className="control-panel" style={{
        position: 'absolute',
        top: 20,
        left: 20,
        background: 'rgba(255, 255, 255, 0.95)',
        padding: '20px',
        borderRadius: '12px',
        boxShadow: '0 8px 16px rgba(0,0,0,0.2)',
        zIndex: 1000,
        maxWidth: '280px',
        maxHeight: '90vh',
        overflowY: 'auto'
      }}>
        <h3 style={{margin: '0 0 20px 0', fontSize: '20px', color: '#1f2937', borderBottom: '2px solid #3b82f6', paddingBottom: '10px'}}>
          📊 Knowledge Graph Controls
        </h3>
        
        <div style={{marginBottom: '20px'}}>
          <label style={{display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#374151'}}>
            📚 Data Source:
          </label>
          <select
            value={dataSource}
            onChange={(e) => {
              setDataSource(e.target.value);
              setSelectedChapter('all');
            }}
            style={{width: '100%', padding: '10px', borderRadius: '8px', border: '2px solid #e5e7eb', fontSize: '14px'}}
          >
            <option value="ssc">SSC Only</option>
            <option value="hsc">HSC Only</option>
            <option value="both">Both SSC & HSC</option>
          </select>
        </div>

        <div style={{marginBottom: '20px'}}>
          <label style={{display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#374151'}}>
            📖 Filter by Chapter:
          </label>
          <select
            value={selectedChapter}
            onChange={(e) => setSelectedChapter(e.target.value)}
            style={{width: '100%', padding: '10px', borderRadius: '8px', border: '2px solid #e5e7eb', fontSize: '14px'}}
          >
            <option value="all">All Chapters ({chapters.length})</option>
            {chapters.map(chapter => (
              <option key={chapter.id} value={chapter.id}>
                [{chapter.level}] {chapter.title.substring(0, 30)}...
              </option>
            ))}
          </select>
        </div>
        
        <div style={{marginBottom: '20px'}}>
          <label style={{display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#374151'}}>
            🌐 Language / ভাষা:
          </label>
          <select 
            value={language} 
            onChange={(e) => setLanguage(e.target.value)}
            style={{width: '100%', padding: '10px', borderRadius: '8px', border: '2px solid #e5e7eb', fontSize: '14px'}}
          >
            <option value="english">English</option>
            <option value="bangla">বাংলা</option>
            <option value="both">Both / উভয়</option>
          </select>
        </div>

        <div style={{marginBottom: '20px'}}>
          <label style={{display: 'flex', alignItems: 'center', cursor: 'pointer', padding: '10px', background: '#f3f4f6', borderRadius: '8px'}}>
            <input
              type="checkbox"
              checked={showLabels}
              onChange={(e) => setShowLabels(e.target.checked)}
              style={{marginRight: '10px', width: '18px', height: '18px', cursor: 'pointer'}}
            />
            <span style={{fontWeight: 'bold', color: '#374151'}}>🏷️ Show Node Labels</span>
          </label>
        </div>
        
        <div style={{marginBottom: '20px'}}>
          <h4 style={{margin: '0 0 12px 0', fontSize: '16px', color: '#374151'}}>🎨 Difficulty Legend:</h4>
          <div style={{display: 'flex', alignItems: 'center', marginBottom: '10px', padding: '8px', background: '#f9fafb', borderRadius: '6px'}}>
            <div style={{
              width: '24px',
              height: '24px',
              borderRadius: '50%',
              background: difficultyColors.basic,
              marginRight: '12px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
            }}></div>
            <span style={{fontSize: '14px', fontWeight: '500'}}>Basic / মৌলিক</span>
          </div>
          <div style={{display: 'flex', alignItems: 'center', marginBottom: '10px', padding: '8px', background: '#f9fafb', borderRadius: '6px'}}>
            <div style={{
              width: '24px',
              height: '24px',
              borderRadius: '50%',
              background: difficultyColors.intermediate,
              marginRight: '12px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
            }}></div>
            <span style={{fontSize: '14px', fontWeight: '500'}}>Intermediate / মধ্যবর্তী</span>
          </div>
          <div style={{display: 'flex', alignItems: 'center', marginBottom: '10px', padding: '8px', background: '#f9fafb', borderRadius: '6px'}}>
            <div style={{
              width: '24px',
              height: '24px',
              borderRadius: '50%',
              background: difficultyColors.advanced,
              marginRight: '12px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
            }}></div>
            <span style={{fontSize: '14px', fontWeight: '500'}}>Advanced / উন্নত</span>
          </div>
        </div>
        
        <div style={{fontSize: '13px', color: '#6b7280', background: '#f9fafb', padding: '12px', borderRadius: '8px'}}>
          <p style={{margin: '6px 0', fontWeight: '500'}}>📚 = Chapter</p>
          <p style={{margin: '6px 0', fontWeight: '500'}}>📖 = Topic</p>
          <p style={{margin: '6px 0', color: '#ef4444', fontWeight: '500'}}>🔴 Red arrow = Prerequisite</p>
          <p style={{margin: '6px 0', color: '#3b82f6', fontWeight: '500'}}>🔵 Blue arrow = Next Topic</p>
          <p style={{margin: '6px 0', color: '#8b5cf6', fontWeight: '500'}}>🟣 Purple = Related</p>
          <p style={{margin: '12px 0 6px 0', fontWeight: 'bold', color: '#374151'}}>💡 Tips:</p>
          <p style={{margin: '4px 0', fontSize: '12px'}}>• Click nodes for details</p>
          <p style={{margin: '4px 0', fontSize: '12px'}}>• Drag nodes to rearrange</p>
          <p style={{margin: '4px 0', fontSize: '12px'}}>• Scroll to zoom in/out</p>
        </div>
      </div>
      
      <svg ref={svgRef} style={{background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)'}}></svg>
      
      {selectedNode && (
        <DetailPanel 
          node={selectedNode} 
          language={language}
          onClose={() => setSelectedNode(null)}
        />
      )}
    </div>
  );
};

const DetailPanel = ({ node, language, onClose }) => {
  const getContent = (content) => {
    if (!content) return null;
    
    if (language === 'english') return content.english || content.descriptionEnglish;
    if (language === 'bangla') return content.bangla || content.descriptionBangla;
    
    return content.english || content.descriptionEnglish;
  };
  
  return (
    <div style={{
      position: 'absolute',
      top: 20,
      right: 20,
      width: '420px',
      maxHeight: '90vh',
      overflow: 'auto',
      background: 'rgba(255, 255, 255, 0.98)',
      padding: '24px',
      borderRadius: '12px',
      boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
      zIndex: 1000
    }}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '20px'}}>
        <h2 style={{margin: 0, fontSize: '22px', color: '#1f2937', lineHeight: '1.3'}}>
          {language === 'bangla' ? node.titleBangla : node.titleEnglish}
        </h2>
        <button 
          onClick={onClose}
          style={{
            background: '#ef4444',
            border: 'none',
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            fontSize: '20px',
            cursor: 'pointer',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s'
          }}
          onMouseOver={(e) => e.target.style.background = '#dc2626'}
          onMouseOut={(e) => e.target.style.background = '#ef4444'}
        >
          ×
        </button>
      </div>
      
      {(node.content?.descriptionEnglish || node.content?.descriptionBangla) && (
        <div style={{marginBottom: '20px', padding: '16px', background: '#f0f9ff', borderLeft: '4px solid #3b82f6', borderRadius: '6px'}}>
          <h3 style={{fontSize: '16px', marginBottom: '10px', color: '#1e40af'}}>
            📝 {language === 'bangla' ? 'বর্ণনা' : 'Description'}
          </h3>
          <p style={{margin: 0, lineHeight: '1.7', color: '#1e3a8a'}}>
            {getContent({
              english: node.content.descriptionEnglish,
              bangla: node.content.descriptionBangla
            })}
          </p>
        </div>
      )}
      
      <div style={{
        display: 'flex',
        gap: '12px',
        paddingTop: '20px',
        borderTop: '2px solid #e5e7eb'
      }}>
        <span style={{
          padding: '8px 16px',
          background: node.level === 'SSC' ? '#dbeafe' : '#fce7f3',
          color: node.level === 'SSC' ? '#1e40af' : '#9f1239',
          borderRadius: '8px',
          fontSize: '14px',
          fontWeight: 'bold'
        }}>
          {node.level}
        </span>
        <span style={{
          padding: '8px 16px',
          background: node.difficulty === 'basic' ? '#dcfce7' :
                     node.difficulty === 'intermediate' ? '#fef3c7' : '#fee2e2',
          color: node.difficulty === 'basic' ? '#166534' :
                node.difficulty === 'intermediate' ? '#92400e' : '#991b1b',
          borderRadius: '8px',
          fontSize: '14px',
          fontWeight: 'bold',
          textTransform: 'capitalize'
        }}>
          {node.difficulty}
        </span>
        <span style={{
          padding: '8px 16px',
          background: '#f3f4f6',
          color: '#374151',
          borderRadius: '8px',
          fontSize: '14px',
          fontWeight: 'bold'
        }}>
          {node.nodeType === 'chapter' ? '📚 Chapter' : '📖 Topic'}
        </span>
      </div>
    </div>
  );
};

export default MathKnowledgeGraph;