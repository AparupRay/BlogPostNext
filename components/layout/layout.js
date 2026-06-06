import { Fragment } from "react/jsx-runtime";

import MainNavigation from "./main-navigation";

const Layout = (props) => {
  return (
    <Fragment>
      <MainNavigation />
      <main>{props.children}</main>
    </Fragment>
  );
};

export default Layout;
