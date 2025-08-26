

import { useState } from "react";

export default function Time(props: React.PropsWithChildren) {
  const [now, setNow] = useState(new Date());

  function refreshTime() {
    setNow(new Date());
  }

  return (
    <div
      className="time"
      onMouseEnter={refreshTime} 
    >
      {now.toLocaleString()}
      {props.children}
    </div>
  );
}

