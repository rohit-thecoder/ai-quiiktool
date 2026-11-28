export function AnswerFeedback({selected,correct,options,explanation}:{selected:number;correct:number;options:string[];explanation:string}){
 const right=selected===correct;
 return <div className={"answer-feedback "+(right?"answer-feedback-correct":"answer-feedback-incorrect")} role="status"><div className="feedback-heading"><span className="feedback-icon" aria-hidden="true">{right?"✓":"×"}</span><strong>{right?"Correct answer!":"Review this concept"}</strong></div>{!right&&<p>Your answer: <strong>{options[selected]}</strong></p>}<p>Correct answer: <strong>{options[correct]}</strong></p><p className="feedback-explanation">{explanation}</p></div>
}
