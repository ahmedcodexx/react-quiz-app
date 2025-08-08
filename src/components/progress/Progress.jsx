
const Progress = ({ index, numQuestions, points, maxPoints, answer }) => {
    return (
        <div style={{ paddingTop: '50px', maxWidth: "400px", margin: 'auto' }} >
            <progress style={{width: '100%'}} className='prog' max={numQuestions} value={index + Number(answer !== null)} />
            <span style={{ display: "flex", justifyContent: 'space-between' }}>
                <p style={{ fontSize: '14px' }}>Questions <strong>{index + 1}</strong>/{numQuestions}</p>
                <p style={{ fontSize: '14px' }}><strong>{points}</strong>/{maxPoints} Points</p>
            </span>
        </div>
    )
}

export default Progress