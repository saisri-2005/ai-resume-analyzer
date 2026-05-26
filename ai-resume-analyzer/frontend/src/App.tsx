import { useState } from 'react';
import './App.css';

import ResumeUpload from './components/ResumeUpload';

import {
  CircularProgressbar,
  buildStyles,
} from 'react-circular-progressbar';

import 'react-circular-progressbar/dist/styles.css';

function App() {
  const [resumeText, setResumeText] =
    useState('');

  const [showAnalysis, setShowAnalysis] =
    useState(false);

  const [jobDescription, setJobDescription] =
    useState('');

  // TECH SKILL PATTERN
  const techPattern =
    /\b(React\.js|React|Node\.js|Express\.js|MongoDB|JavaScript|TypeScript|Tailwind CSS|Tailwind|HTML|CSS|REST APIs|GitHub|JWT Authentication|JWT|SQL|Python|Java|Docker|AWS|Firebase|Next\.js|GraphQL|PostgreSQL|Kubernetes|Responsive Design|Problem Solving|Accessibility|Spring Boot|REST|MySQL)\b/gi;

  // EXTRACTED SKILLS
  const extractedSkills = [
    ...new Set(
      jobDescription.match(
        techPattern
      ) || []
    ),
  ];

  // MATCHED SKILLS
  const matchedSkills =
    extractedSkills.filter(
      (skill) =>
        resumeText
          .toLowerCase()
          .includes(
            skill.toLowerCase()
          )
    );

  // MISSING SKILLS
  const missingSkills =
    extractedSkills.filter(
      (skill) =>
        !resumeText
          .toLowerCase()
          .includes(
            skill.toLowerCase()
          )
    );

  // ATS SCORE
  const atsScore =
    extractedSkills.length > 0
      ? Math.round(
          (matchedSkills.length /
            extractedSkills.length) *
            100
        )
      : 0;

  return (
    <div className="app">
      <h1>AI Resume Analyzer</h1>

      {/* UPLOAD BOX */}
      <div className="upload-box">
        <ResumeUpload
          setResumeText={
            setResumeText
          }
        />

        <textarea
          placeholder="Paste Job Description here..."
          value={jobDescription}
          onChange={(e) =>
            setJobDescription(
              e.target.value
            )
          }
          className="jd-input"
        />

        <button
          onClick={() => {
            if (
              resumeText.trim() &&
              jobDescription.trim()
            ) {
              setShowAnalysis(true);
            } else {
              alert(
                'Please upload resume and paste job description'
              );
            }
          }}
        >
          Analyze Resume
        </button>
      </div>

      {/* RESULTS */}
      {showAnalysis &&
        resumeText && (
          <div className="result-box">

            {/* TOP SECTION */}
            <div className="top-section">
              <div className="score-card">

                <div className="score-circle">
                  <CircularProgressbar
                    value={atsScore}
                    text={`${atsScore}%`}
                    styles={buildStyles({
                      textColor:
                        '#fff',
                      pathColor:
                        '#3b82f6',
                      trailColor:
                        '#1e293b',
                    })}
                  />
                </div>

                <h2>
                  Resume Match
                  Analysis
                </h2>

                <p>
                  Your resume
                  matches{' '}
                  <strong>
                    {atsScore}%
                  </strong>{' '}
                  of the job
                  requirements.
                </p>

                <div className="status">
                  {atsScore >= 75
                    ? 'Excellent Match 🚀'
                    : atsScore >= 50
                    ? 'Good Match 👍'
                    : 'Needs Improvement ⚠️'}
                </div>

              </div>
            </div>

            {/* GRID */}
            <div className="analysis-grid">

              {/* MATCHED */}
              <div className="analysis-card">
                <h3>
                  Matched Skills
                </h3>

                <div className="skills">
                  {matchedSkills.length >
                  0 ? (
                    matchedSkills.map(
                      (
                        skill
                      ) => (
                        <span
                          key={
                            skill
                          }
                          className="skill-badge"
                        >
                          {
                            skill
                          }
                        </span>
                      )
                    )
                  ) : (
                    <p>
                      No matched
                      skills
                    </p>
                  )}
                </div>
              </div>

              {/* MISSING */}
              <div className="analysis-card">
                <h3>
                  Missing Skills
                </h3>

                <div className="skills">
                  {missingSkills.length >
                  0 ? (
                    missingSkills.map(
                      (
                        skill
                      ) => (
                        <span
                          key={
                            skill
                          }
                          className="missing-badge"
                        >
                          {
                            skill
                          }
                        </span>
                      )
                    )
                  ) : (
                    <p>
                      No missing
                      skills
                    </p>
                  )}
                </div>
              </div>

            </div>

            {/* SUGGESTIONS */}
            <div className="suggestion-box">
              <h3>
                Resume Suggestions
              </h3>

              <ul>
                {missingSkills
                  .slice(0, 5)
                  .map(
                    (
                      skill
                    ) => (
                      <li
                        key={
                          skill
                        }
                      >
                        Add{' '}
                        {
                          skill
                        }{' '}
                        to your
                        resume
                      </li>
                    )
                  )}
              </ul>
            </div>

          </div>
        )}
    </div>
  );
}

export default App;