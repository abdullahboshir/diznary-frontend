/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Swal from "sweetalert2";
import FormWrapper from "@/components/form/FormWrapper";
import InputField from "@/components/form/InputField";
import loginImg from "../../../../public/images/hero/hero-img.png";
import logo from "../../../../public/images/logo.png";
import { Login, Register } from "@/services/auth/authService";
// import Spinner from "@/components/ui/spinner";

const LoginForm = () => {
  const [isLoggedin, setIsLoggedin] = useState(true);
  const [loginError, setLoginError] = useState("");
  const [passError, setPassError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  //   const { data: session, status } = useSession();
  const router = useRouter();

  const handleLogin = async (data: any) => {
    try {
      setIsLoading(true);
      setLoginError(""); // Clear previous errors

      if (isLoggedin) {
        // Login Logic
        const loginPayload = {
          email: data.email,
          password: data.password
        };
        const res = await Login(loginPayload);
        setIsLoading(false);

        if (res?.accessToken) {
          router.push("/");
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Logged in successful",
            showConfirmButton: false,
            timer: 1500,
          });
        } else {
          // Handle Login Error (NestJS standard error or Custom error)
          setLoginError(res?.message || res?.error || "Login Failed");
        }
      } else {
        // Register Logic
        const res = await Register(data);
        setIsLoading(false);

        // If registration is successful, we get a user object (with _id or id) without error/statusCode
        // If failed, we get { statusCode, message, error }

        if (res?._id || res?.id || res?.email) { // Simple check for user object
          Swal.fire({
            position: "center",
            icon: "success",
            title: "Registration successful!",
            text: "Please login with your new account.",
            showConfirmButton: true,
          });
          setIsLoggedin(true); // Switch to login view
        } else {
          // Handle Register Error
          setLoginError(res?.message || res?.error || "Registration Failed");
          Swal.fire({
            icon: "error",
            title: "Registration Failed",
            text: res?.message || "Something went wrong",
          });
        }
      }

    } catch (error: any) {
      setIsLoading(false);
      console.log("got adn errorrrrr", error);
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: `got an error ${error?.message}`,
      });
    }
  };

  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center px-4">
      <div className="relative flex flex-col lg:flex-row shadow-2xl rounded-2xl w-full sm:w-[90vw] lg:w-[60vw] max-w-6xl overflow-hidden">
        {/* Left Image Panel */}
        <div className="w-full lg:w-1/2 relative h-64 lg:h-auto">
          <Image src={loginImg.src} fill alt="Tour" className="object-cover" />
          <div className="absolute inset-0 bg-black/50 p-3 flex flex-col justify-between text-white">
            <div>
              <Image src={logo.src} width={80} height={80} alt="Logo" />
            </div>
            <div className="text-center">
              <h2 className="text-3xl font-bold">Diznary</h2>
              <p className="text-sm mt-2">
                Transforming brands with premium design and cutting-edge technology.
              </p>
            </div>
            <div className="text-center">
              {/* <SocialLogin /> */}
            </div>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="w-full lg:w-1/2 bg-white p-6 sm:p-8 space-y-3">
          {loginError && (
            <div>
              <p className="text-red-400 font-semibold text-xl">
                {typeof loginError === "string" &&
                  loginError.includes("ENOTFOUND ")
                  ? "Network loginError"
                  : loginError}
              </p>
            </div>
          )}
          <FormWrapper onSubmit={handleLogin}>
            <div className="flex flex-col gap-5">
              {!isLoggedin && (
                <InputField
                  name="firstName"
                  type="text"
                  placeholder="First Name"
                />
              )}

              {!isLoggedin && (
                <InputField
                  name="lastName"
                  type="text"
                  placeholder="Last Name"
                />
              )}
              <InputField name="email" type="email" placeholder="Email" />
              <InputField
                name="password"
                type="password"
                placeholder="Password"
              />

              {isLoggedin ? (
                <div className="text-sm text-red-500">
                  <Link href="/" className="!underline text-blue-600">
                    Forgot Password?
                  </Link>
                </div>
              ) : (
                <div className="text-sm text-red-500">{passError}</div>
              )}

              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? "Processing..." : isLoggedin ? "Login" : "Sign Up"}
              </Button>
            </div>
          </FormWrapper>

          <div className="text-center">
            {isLoggedin ? (
              <p
                className="text-sm !underline hover:underline cursor-pointer"
                onClick={() => setIsLoggedin(false)}
              >
                Create a new account
              </p>
            ) : (
              <p
                className=" text-sm !underline cursor-pointer"
                onClick={() => setIsLoggedin(true)}
              >
                Already have an account?
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
