import React from "react";
import "./Intro.css";
const Hooks = () => {
  return (
    <div className="ms-3 mt-3">
      <h1 className="head1">Hooks in React JS</h1>
      <br></br>
      <h2 className="head1">What are Hooks?</h2>
      <p className="para1">
        Hooks are special functions introduced in React 16.8 that allow you to
        use state and other React features inside functional components.
        <br></br> They eliminate the need to use class components for features
        like state management or lifecycle methods.
      </p>
      <br></br>

      <h2 className="head1">Why Hooks?</h2>
      <p className="para1">
        • Simpler Code: Use state and logic in functional components.<br></br>•
        Reusability: Share stateful logic between components without changing
        their hierarchy.<br></br>• Cleaner Lifecycle Management: Avoid
        complicated class lifecycle methods.<br></br>• Modern React Standard:
        Encouraged for new React applications.
      </p>
      <br></br>

      <h2 className="head1">Commonly Used Hooks</h2>
      <p className="para1">
        1. useState<br></br>• Manages state inside functional components.
        <br></br>• Allows dynamic updating of UI based on user interaction or
        events.<br></br>
        <br></br>
        2. useEffect<br></br>• Handles side effects like API calls,
        subscriptions, or timers.<br></br> • Replaces most lifecycle methods from class
        components.<br></br>
        <br></br>
        3. useContext <br></br>• Provides a way to share data across components without
        passing props manually.<br></br>
        <br></br>
        4. useRef<br></br>• Access DOM elements directly and persist values
        between renders.<br></br>
        <br></br>
        5. useReducer<br></br>• Alternative to useState for complex state
        management with multiple actions.<br></br>
        <br></br>
        6. Custom Hooks<br></br>• Developers can create their own hooks to
        encapsulate reusable logic.
      </p>
      <br></br>
    </div>
  );
};

export default Hooks;
