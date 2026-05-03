export const InterestsCard = ({ interests = [] }: { interests?: string[] }) => (
  <div className="card">
    <div className="card-header">Интересы</div>

    <div className="card-content">
      {interests.length > 0 ? (
        <ul>
          {interests.map((hobby, index) => {
            return <li key={index}>{hobby}</li>;
          })}
        </ul>
      ) : (
        'не указано'
      )}
    </div>
  </div>
);
