import Heading from "../ui/Heading";
import Row from "../ui/Row";
import CabinTable from "../features/cabins/CabinTable";
import Button from "../ui/Button";
import CreateCabinForm from "../features/cabins/CreateCabinForm";
import { useState } from "react";
function Cabins() {
  const [showForm, setShowForm] = useState(false);
  return (
    <>
      <Row type="horizontal">
        <Heading as="h1">همه ی سوییت ها</Heading>
        <p>فیلتر / مرتب کردن</p>
      </Row>
      <Row>
        <CabinTable />
      </Row>
      <Button onClick={() => setShowForm((show) => !show)}>
        افزودن سوییت جدید
      </Button>
      {showForm && <CreateCabinForm />}
    </>
  );
}

export default Cabins;
