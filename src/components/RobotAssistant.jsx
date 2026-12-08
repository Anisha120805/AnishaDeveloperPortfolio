import { useState } from "react";

export default function RobotAssistant() {
  const [open, setOpen] = useState(false);
  return (
    <div className="robot-widget">
      {open && <div className="robot-message"><strong>Hi, I’m AniBot!</strong><p>Welcome to Anisha’s portfolio. Explore her skills and projects, or use the contact section to say hello.</p><button onClick={() => setOpen(false)}>Got it</button></div>}
      <button className="robot" aria-label="Open portfolio assistant" onClick={() => setOpen(!open)}>
        <span className="robot-antenna" /><span className="robot-head"><i /><i /></span><span className="robot-body">✦</span>
      </button>
    </div>
  );
}