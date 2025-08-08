const styleBtn = {
    position: 'relative',
    fontSize: '14px',
    // left: '200px',
    // bottom: '-30px',
}

function CustomBtn({ dispatch, dispatchType, btnName }) {
    return (
        <><button style={styleBtn} onClick={() => dispatch({ type:`${dispatchType}`})}>{btnName}</button></>
    )
}

export default CustomBtn