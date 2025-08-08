import Swal from "sweetalert2"

const Error = ({error}) => {
{error && Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "Data access error!. Please check the link or try Again later.",
  color: '#bebebe',
  background: '#242424',
  confirmButtonColor: '#36BCF7'
})}
  return (
    <>
    <h1 style={{paddingTop: "200px"}} >There was an error fetching questions.</h1>
    </>
  )
}

export default Error