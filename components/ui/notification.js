import ReactDOM from "react-dom";

import classes from "./notification.module.css";

function Notification(props) {
  const { title, message, status } = props;

  let statusClasses = "";

  if (status === "success") {
    statusClasses = classes.success;
  }

  if (status === "error") {
    statusClasses = classes.error;
  }

  const cssClasses = `${classes.notification} ${statusClasses}`;

  return ReactDOM.createPortal(
    //purpose of portal is to render the component outside the main app component, in this case we want to render it in the body of the document, so we need to specify the id of the element where we want to render it
    <div className={cssClasses}>
      <h2>{title}</h2>
      <p>{message}</p>
    </div>,
    document.getElementById("notification"),
  );
}

export default Notification;

//What is the benefit of using portal? The benefit of using portal is that it allows us to render the component outside the main app component, which can be useful for things like modals, tooltips, and notifications, where we want to render the component on top of other components, without affecting the layout of the main app component.
