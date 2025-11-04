import styled from "styled-components";
import Logo from "./Logo";
import MainNav from "./MainNav";
import { useState } from "react";
import Button from "./Button";
const StyledSidebar = styled.aside`
  background-color: var(--color-grey-0);
  border-left: 1px solid var(--color-grey-100);
  grid-row: 1/-1;
  display: flex;
  flex-direction: column;
  gap: 2.4rem;
`;
function Sidebar() {
  const [showNav, setShowNav] = useState(true);
  return (
    <>
      {!showNav ? (
        <Button onClick={() => setShowNav((show) => !show)}>showNav</Button>
      ) : (
        <StyledSidebar>
          <Logo />
          <MainNav />
        </StyledSidebar>
      )}
    </>
  );
}

export default Sidebar;
