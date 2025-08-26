import Button from "./comps/Button";
import Time from "./comps/Time";
import "./comps/Button.css"
import "./App.css"
import Header from "./comps/Header";
import ProfileCard from "./comps/ProfileCard";
import giti from "./assets/giti.jpg"
import Footer from "./comps/Footer";


export default function App() {
  return (
    <div className="app">
      <Header></Header>
 <main className="main">
      <ProfileCard
        urlToImg={giti}
        altToImg="avatar"
        description="beginer programing"
        className="FriendButton"
      >
        moty mintzberg
      </ProfileCard>
      <ProfileCard
        urlToImg="https://picsum.photos/200"
        altToImg="avatar"
        description="beginer programing"
        className="TeacherButton"
      >
        ariel ben-pazi
      </ProfileCard>

       <ProfileCard
        urlToImg="https://picsum.photos/210"
        altToImg="avatar"
        description="beginer programing"
        className="StudentButton"
      >
        shmaryau zalmanov
      </ProfileCard>
      </main>


      <Time></Time>
      <Footer></Footer>
    </div>
  )
}




