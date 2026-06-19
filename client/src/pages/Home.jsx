import { useState } from "react";
import pdfToText from "react-pdftotext";
import jsPDF from "jspdf";

import {
  analyzeResume,
  generateQuestions,
  evaluateAnswer
} from "../lib/api";

function Home() {

  const [jd, setJd] = useState("");
  const [cv, setCv] = useState("");

  const [analysis, setAnalysis] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);

  const [fileName, setFileName] = useState("");

  const [answers, setAnswers] = useState({});
  const [evaluations, setEvaluations] = useState({});

  const handlePDFUpload = async (e) => {

    const file = e.target.files[0];

    if (!file) return;

    try {

      setFileName(file.name);

      const text = await pdfToText(file);

      setCv(text);

    } catch (err) {

      console.error(err);

      alert("Unable to read PDF");

    }
  };

  const handleAnalyze = async () => {

    if (!jd.trim() || !cv.trim()) {

      alert(
        "Please provide both Job Description and Resume"
      );

      return;
    }

    try {

      setLoading(true);

      const analysisData =
        await analyzeResume({
          jd,
          cv
        });

      setAnalysis(analysisData);

      const questionsData =
        await generateQuestions(
          analysisData
        );

      setQuestions(
        questionsData.questions || []
      );

    } catch (err) {

      console.error(err);

      alert("Analysis failed");

    } finally {

      setLoading(false);

    }
  };

  const handleEvaluate =
    async (index, question) => {

      const answer =
        answers[index];

      if (!answer) {

        alert(
          "Please write an answer first"
        );

        return;
      }

      try {

        const result =
          await evaluateAnswer(
            question,
            answer
          );

        setEvaluations(
          prev => ({
            ...prev,
            [index]: result
          })
        );

      } catch (err) {

        console.error(err);

      }
    };

  const matchPercentage =
    analysis?.matchScore || 0;

  const recommendation =
    matchPercentage >= 75
      ? "Strong Match"
      : matchPercentage >= 50
      ? "Moderate Match"
      : "Weak Match";

  const downloadReport = () => {

    if (!analysis) return;

    const doc = new jsPDF();

    doc.setFontSize(22);

    doc.text(
      "TalentLens AI ATS Report",
      20,
      20
    );

    doc.setFontSize(14);

    doc.text(
      `Match Score: ${matchPercentage}%`,
      20,
      40
    );

    doc.text(
      `Hiring Recommendation: ${recommendation}`,
      20,
      50
    );

    doc.text(
      "Skills:",
      20,
      70
    );

    doc.text(
      analysis.skills.join(", "),
      20,
      80,
      {
        maxWidth: 170
      }
    );

    doc.text(
      "Requirements:",
      20,
      120
    );

    doc.text(
      analysis.requirements.join(", "),
      20,
      130,
      {
        maxWidth: 170
      }
    );

    doc.text(
      "Missing Skills:",
      20,
      170
    );

    doc.text(
      analysis.gaps.join(", "),
      20,
      180,
      {
        maxWidth: 170
      }
    );

    doc.save(
      "TalentLens_Report.pdf"
    );
  };

  return (

    <div className="app">

      <section className="hero">

        <div className="hero-badge">
          AI Powered Career Intelligence
        </div>

        <h1>
          TalentLens AI
        </h1>

        <p>
          Analyze resumes, discover skill gaps,
          generate interview questions and
          evaluate answers.
        </p>

      </section>

      <div className="card">

        <div className="input-header">

          <h2>
            Job Description
          </h2>

        </div>

        <textarea
          placeholder="Paste Job Description..."
          value={jd}
          onChange={(e) =>
            setJd(e.target.value)
          }
        />

        <div
          className="input-header"
          style={{
            marginTop: "20px"
          }}
        >

          <h2>
            Candidate Resume
          </h2>

        </div>

        <input
          type="file"
          accept=".pdf"
          onChange={handlePDFUpload}
        />

        {
          fileName &&
          (
            <p className="file-name">
              {fileName}
            </p>
          )
        }

        <textarea
          placeholder="Paste Resume..."
          value={cv}
          onChange={(e) =>
            setCv(e.target.value)
          }
        />

        <button
          onClick={handleAnalyze}
          disabled={loading}
        >

          {
            loading
              ? "Analyzing..."
              : "Analyze Resume"
          }

        </button>

      </div>

      {
        loading &&
        (
          <div className="card">

            <h3>
              AI is analyzing...
            </h3>

          </div>
        )
      }

      {
        analysis &&
        (
          <>

            <div className="card">

              <button
                onClick={downloadReport}
              >
                Download ATS Report
              </button>

            </div>

            <div className="stats-grid">

              <div className="stat-card">

                <h2>
                  {matchPercentage}%
                </h2>

                <p>
                  ATS Match
                </p>

              </div>

              <div className="stat-card">

                <h2>
                  {analysis.skills?.length || 0}
                </h2>

                <p>
                  Skills
                </p>

              </div>

              <div className="stat-card">

                <h2>
                  {analysis.gaps?.length || 0}
                </h2>

                <p>
                  Gaps
                </p>

              </div>

            </div>

            <div className="card">

              <h2>
                Hiring Recommendation
              </h2>

              <h3>
                {recommendation}
              </h3>

            </div>

            <div className="analysis-grid">

              <div className="card">

                <h2>
                  Skills
                </h2>

                {
                  analysis.skills?.map(
                    (
                      skill,
                      index
                    ) => (
                      <div
                        key={index}
                        className="badge"
                      >
                        {skill}
                      </div>
                    )
                  )
                }

              </div>

              <div className="card">

                <h2>
                  Requirements
                </h2>

                {
                  analysis.requirements?.map(
                    (
                      item,
                      index
                    ) => (
                      <div
                        key={index}
                        className="badge"
                      >
                        {item}
                      </div>
                    )
                  )
                }

              </div>

              <div className="card">

                <h2>
                  Missing Skills
                </h2>

                {
                  analysis.gaps?.length
                    ? analysis.gaps.map(
                        (
                          gap,
                          index
                        ) => (
                          <div
                            key={index}
                            className="badge"
                          >
                            {gap}
                          </div>
                        )
                      )
                    : (
                      <div>
                        No major gaps found
                      </div>
                    )
                }

              </div>

            </div>

          </>
        )
      }

      {
        questions.length > 0 &&
        (
          <div className="card">

            <h2>
              AI Interview Questions
            </h2>

            {
              questions.map(
                (
                  q,
                  index
                ) => (
                  <div
                    key={index}
                    className="question-card"
                  >

                    <h4>
                      {index + 1}.
                      {" "}
                      {q.question}
                    </h4>

                    <textarea
                      placeholder="Write your answer..."
                      value={
                        answers[index] || ""
                      }
                      onChange={(e) =>
                        setAnswers(
                          prev => ({
                            ...prev,
                            [index]:
                              e.target.value
                          })
                        )
                      }
                    />

                    <button
                      onClick={() =>
                        handleEvaluate(
                          index,
                          q.question
                        )
                      }
                    >
                      Evaluate Answer
                    </button>

                    {
                      evaluations[index] &&
                      (
                        <div
                          style={{
                            marginTop: "15px"
                          }}
                        >

                          <h4>
                            Score:
                            {" "}
                            {
                              evaluations[index]
                                .score
                            }
                            /10
                          </h4>

                          <p>
                            {
                              evaluations[index]
                                .feedback
                            }
                          </p>

                        </div>
                      )
                    }

                  </div>
                )
              )
            }

          </div>
        )
      }

    </div>
  );
}

export default Home;