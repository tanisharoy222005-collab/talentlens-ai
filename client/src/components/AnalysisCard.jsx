function AnalysisCard({
  analysis
}) {
  return (
    <div className="card">
      <h2>
        Analysis Result
      </h2>

      <h3>Skills</h3>

      {
        analysis.skills.map(
          (skill,index)=>(
            <span
              key={index}
              className="skill"
            >
              {skill}
            </span>
          )
        )
      }

      <h3
        style={{
          marginTop:"20px"
        }}
      >
        Gaps
      </h3>

      {
        analysis.gaps.map(
          (gap,index)=>(
            <span
              key={index}
              className="skill"
            >
              {gap}
            </span>
          )
        )
      }
    </div>
  );
}
export default AnalysisCard;