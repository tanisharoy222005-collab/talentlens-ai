import { useState } from "react";

function InputForm({ onAnalyze }) {
  const [jd,setJd] =
    useState("");

  const [cv,setCv] =
    useState("");

  const [loading,setLoading] =
    useState(false);

  async function handleSubmit(e){
    e.preventDefault();

    setLoading(true);

    await onAnalyze(jd,cv);

    setLoading(false);
  }

  return (
    <div className="card">
      <form
        onSubmit={handleSubmit}
      >
        <h2>
          Resume Analysis
        </h2>

        <textarea
          placeholder="Paste Job Description"
          value={jd}
          onChange={(e)=>
            setJd(e.target.value)
          }
        />

        <textarea
          placeholder="Paste Resume"
          value={cv}
          onChange={(e)=>
            setCv(e.target.value)
          }
        />

        <button type="submit">
          {
            loading
            ? "Analyzing..."
            : "Analyze Candidate"
          }
        </button>
      </form>
    </div>
  );
}

export default InputForm;