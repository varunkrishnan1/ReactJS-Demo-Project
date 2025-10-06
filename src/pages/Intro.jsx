import React from "react";
import "./Intro.css";

const Intro = () => {
  return (
    <div className="ms-3 mt-3">
      <h1 className="head2">Introduction To ReactJS</h1>
      <br></br>
      <p className="para1">
        React JS is an open-source JavaScript library developed by Facebook for
        building user interfaces, especially for single-page applications
        (SPAs). It allows developers to create reusable UI components that make
        <br></br>
        web applications fast, dynamic, and interactive.
      </p>
      <br></br>

      <h1 className="head2">Key Features of React JS</h1>
      <p className="para1">
        {" "}
        • Component-Based Architecture: Build UIs using small, reusable
        components.<br></br>• Virtual DOM: React updates only the parts of the
        page that change, improving performance.<br></br>• Declarative: You
        describe what the UI should look like, and React takes care of updating
        it efficiently.<br></br>• Unidirectional Data Flow: Data flows from
        parent to child components, making apps predictable and easier to debug.
        <br></br>• JSX (JavaScript XML): Allows writing HTML-like syntax
        directly in JavaScript.
      </p>
      <br></br>

      <h1 className="head2">Why Use React JS?</h1>
      <br></br>
      <p className="para1">
        {" "}
        • Fast Rendering: Efficient updates using Virtual DOM.<br></br>•
        Reusable Components: Save time and maintain consistency across your app.
        <br></br>• Strong Community: Large ecosystem with libraries and tools
        like Redux, React Router, and more.<br></br>• SEO-Friendly: Can be
        optimized for search engines when combined with frameworks like Next.js.
        <br></br>• Cross-Platform: With React Native, you can build mobile apps
        using the same knowledge.
      </p>
      <br></br>

      <h1 className="head2">Applications of React JS</h1>
      <br></br>
      <p className="para1">
        • Social Media Platforms (e.g., Facebook)<br></br>• E-commerce Websites
        (dynamic product pages)<br></br>• Dashboards and Data Visualization
        tools<br></br>• Real-time Chat Applications<br></br>• Blogs and Content
        Management Systems
      </p>
    </div>
  );
};

export default Intro;
