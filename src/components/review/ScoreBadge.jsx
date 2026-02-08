const ScoreBadge = ({ score }) => {
    const badgeClass = score >= 50 ? 'good-score' : 'low-score';
    
    return (
      <div className={`score-badge ${badgeClass}`}>
        <h2>Score: {score}%</h2>
      </div>
    );
  };
  
  export default ScoreBadge;
  