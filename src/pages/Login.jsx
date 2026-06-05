import { Formik, Form, Field, ErrorMessage } from "formik";
import { Link } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import * as Yup from "yup";
import "react-toastify/dist/ReactToastify.css";
import "./LoginSignup.css";

function Login() {
  const loginInfo = {
    userMail: "",
    userPass: "",
  };

  const loginRules = Yup.object({
    userMail: Yup.string()
      .email("Invalid email")
      .required("Please enter email"),

    userPass: Yup.string()
      .required("Please enter password"),
  });

  const checkUser = (data) => {
    const savedInfo = JSON.parse(
      localStorage.getItem("userAccount")
    );

    if (!savedInfo) {
      toast.error("Please create an account first");
      return;
    }

    if (
      data.userMail === savedInfo.studentMail &&
      data.userPass === savedInfo.studentPass
    ) {
      toast.success("Login Successful");
    } else {
      toast.error("Invalid Email or Password");
    }
  };

  return (
    <div className="pageBox">
      <div className="formCard">
        <h1 className="formTitle">Login</h1>

        <Formik
          initialValues={loginInfo}
          validationSchema={loginRules}
          onSubmit={checkUser}
        >
          <Form>
            <div className="inputArea">
              <h4>Email</h4>
              <Field
                type="email"
                name="userMail"
              />

              <ErrorMessage
                name="userMail"
                component="div"
                className="errorText"
              />
            </div>

            <div className="inputArea">
              <h4>Password</h4>
              <Field
                type="password"
                name="userPass"
              />

              <ErrorMessage
                name="userPass"
                component="div"
                className="errorText"
              />
            </div>

            <button
              type="submit"
              className="mainBtn"
            >
              Login
            </button>

            <p className="bottomText">
              Don't have an account?
              <Link to="/signup"> Sign Up</Link>
            </p>
          </Form>
        </Formik>

        <ToastContainer />
      </div>
    </div>
  );
}

export default Login;