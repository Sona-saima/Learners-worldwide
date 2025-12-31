import React from "react";
import Layout from "../../../common/Layout";
import { Link, useNavigate } from "react-router-dom";
import Usersidebar from "../../../common/Usersidebar";
import { useForm } from "react-hook-form";
import { apiUrl, token } from "../../../common/Config";
import toast from "react-hot-toast";

const EditCourses = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const onSubmit = async (data) => {
    await fetch(`${apiUrl}/courses`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    })
      .then((res) => res.json())
      .then((result) => {
        if (result.status === 200) {
          toast.success(result.message);
          navigate("/account/courses/edit/" + result.data.id);
        } else {
          toast.error(result.message);
        }
      });
  };
  return (
    <Layout>
      <section className="section-4">
        <div className="container pb-5 pt-3">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link to="/account">Account</Link>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                Edit Course
              </li>
            </ol>
          </nav>
          <div className="row">
            <div className="col-md-12 mt-5 mb-3">
              <div className="d-flex justify-content-between">
                <h2 className="h4 mb-0 pb-0">Create Course</h2>
              </div>
            </div>
            <div className="col-lg-3 account-sidebar">
              <Usersidebar />
            </div>
            <div className="col-lg-9">
              <div className="row">
                <div className="col-mid-7">
                  <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="card border-0 shadow-lg">
                      <div className="card-body p-4">
                        <h4 className ="h5 border-bottom pb-3 mb-3">Course Details</h4>
                        <div className="mb-3">
                          <label htmlFor="title">Title</label>
                          <input
                            type="text"
                            {...register("Title", {
                              required: "The title field is required.",
                            })}
                            className={`form-control ${
                              errors.title && "is-invalid"
                            }`}
                            placeholder="Title"
                          ></input>
                          {errors.title && (
                            <p className="invalid_feedback">
                              {errors.title.message}
                            </p>
                          )}
                        </div>
                        <button className="btn btn-primary">Continue</button>
                      </div>
                    </div>
                  </form>
                </div>
                <div className="col-mid-5"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default EditCourses;
