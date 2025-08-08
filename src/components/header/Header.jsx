import "./header.css"

const Header = () => {
  return (
    <div style={{display: "flex", justifyContent: 'center', alignItems: 'center', gap: "20px"}}>
        <img src="/public/React-icon.svg" alt="React-Icon" style={{width: "60px", padding: '0', margin: '0'}}/>
        <h1 style={{fontSize: "48px", color: '#36BCF7'}}>React QuiZ</h1>
        <img src="React-icon.svg" alt="React-Icon" style={{width: "60px", padding: '0', margin: '0'}}/>
        <h1 style={{fontSize: "50px", color: '#36BCF7'}}>React QuiZ</h1>
    </div>
  )
}

export default Header
