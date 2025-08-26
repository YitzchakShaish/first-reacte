import Button from "./Button";
import "./ProfileCard.css"
import "./Button.css"

export default function ProfileCard(props) {
  return (
    <div className="card">
      <img 
        src={props.urlToImg} 
        alt={props.altToImg} 
        className="img"
      />
      <p><strong>{props.children}</strong></p>
      <p className="description">{props.description}</p>
      <Button className={props.className}children="click"/>
    </div>
  );
}
