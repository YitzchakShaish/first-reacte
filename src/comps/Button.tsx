

export default function Button(props) {
  return (
    <button onClick={()=> alert(`This is a ${props.className}`)}  className={props.className}>
      {props.children}
      </button>
  )
}
