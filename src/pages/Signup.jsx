import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate, Link } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import "./LoginSignup.css";

function Signup() {
  const movePage = useNavigate();

  const formInfo = {
    studentName: "",
    studentMail: "",
    studentPass: "",
  };

  const signupRules = Yup.object({
    studentName: Yup.string()
      .required("Please enter name"),

    studentMail: Yup.string()
      .email("Invalid email")
      .required("Please enter email"),

    studentPass: Yup.string()
      .min(6, "Minimum 6 characters")
      .required("Please enter password"),
  });

  const saveUser = (data, { resetForm }) => {
    localStorage.setItem(
      "userAccount",
      JSON.stringify(data)
    );

    toast.success("Account Created Successfully");

    resetForm();

    setTimeout(() => {
      movePage("/");
    }, 1500);
  };

  return (
    <div className="pageBox">
      <div className="formCard">
        <h2 className="formTitle">
          Create Account
        </h2>

        <Formik
          initialValues={formInfo}
          validationSchema={signupRules}
          onSubmit={saveUser}
        >
          <Form>
            <div className="inputArea">
              <Field
                type="text"
                name="studentName"
                placeholder="Enter Name"
              />

              <ErrorMessage
                name="studentName"
                component="div"
                className="errorText"
              />
            </div>

            <div className="inputArea">
              <Field
                type="email"
                name="studentMail"
                placeholder="Enter Email"
              />

              <ErrorMessage
                name="studentMail"
                component="div"
                className="errorText"
              />
            </div>

            <div className="inputArea">
              <Field
                type="password"
                name="studentPass"
                placeholder="Enter Password"
              />

              <ErrorMessage
                name="studentPass"
                component="div"
                className="errorText"
              />
            </div>

            <button
              type="submit"
              className="mainBtn"
            >
              Sign Up
            </button>

            <p className="bottomText">
              Already have an account?
              <Link to="/"> Login</Link>
            </p>
          </Form>
        </Formik>

        <ToastContainer />
      </div>
    </div>
  );
}

export default Signup;