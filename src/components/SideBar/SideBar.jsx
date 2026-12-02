import React from "react";
import LenderNewSidebar from "./LenderNewSidebar";

const Sidebar = (props) => {
  return <LenderNewSidebar {...props} />;
};

export default React.memo(Sidebar);
