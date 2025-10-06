import React from "react";
import "./Intro.css";

const Components = () => {
  return (
    <div className="ms-3 mt-3">
      <h1 className="head1">Components in React JS</h1>
      <br></br>
      <h2 className="">What are Components?</h2>
      <p className="para1">
        Components are the building blocks of a React application.<br></br> They
        allow developers to split the UI into independent, reusable pieces that
        can be composed together to build complex user interfaces.
      </p>
      <br></br>

      <h2 className="head1">Types of Components</h2>
      <br></br>
      <p className="para1">
        1. Functional Components<br></br>
        <br></br>• Defined as JavaScript functions.<br></br>• Accept props
        (inputs) and return React elements to render UI.<br></br>• Easier to
        write and commonly used in modern React development.<br></br>
        <br></br>
        2. Class Components<br></br>
        <br></br>• Defined using JavaScript ES6 classes.<br></br>• Can hold
        state and use lifecycle methods.<br></br>• Less commonly used now but
        still supported in React.
      </p>
      <br></br>

      <h2 className="head1">Key Features of Components</h2>
      <br></br>
      <p className="para1">
        • Reusability: Write once, use multiple times across the app.<br></br>•
        Encapsulation: Each component has its own structure, styling, and logic.
        <br></br>• Composition: Components can be nested inside other
        components.<br></br>• Props: Allow passing data from parent to child
        components.<br></br>• State: Allows components to maintain internal data
        and update the UI dynamically.
      </p>
      <br></br>

    </div>
  );
};

export default Components;
