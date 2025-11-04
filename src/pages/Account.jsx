import Heading from "../ui/Heading";
import Row from "../ui/Row";

function Account() {
  return (
    <>
      <Heading as="h1">حساب کاربری خود را آپدیت کنید</Heading>

      <Row>
        <Heading as="h3">آپدیت کردن اطلاعات کاربر</Heading>
        <p>Update user form</p>
      </Row>

      <Row>
        <Heading as="h3">آپدیت کردن پسورد</Heading>
        <p>Update user password form</p>
      </Row>
    </>
  );
}

export default Account;
