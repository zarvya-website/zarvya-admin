'use client'

import Image from "next/image";
import { useState } from "react";

export default function Page() {

    const [showPassword, setShowPassword] = useState(false);

    return (
        <>
            <div className="authentication">
                <div className="account-pages">
                    <div className="container">
                        <div className="justify-content-center row">
                            <div className="col-md-9">
                                <div className="card">
                                    <div className="g-0 row align-items-center">
                                        <div className="d-none d-lg-block p-2 col-lg-5">
                                            <div className="image-box">
                                                <Image src='/images/auth-img.webp' width={386} height={544} alt="auth-img" className="rounded h-100" />
                                            </div>
                                        </div>
                                        <div className="col-lg-7">
                                            <div className="logo-box p-4">
                                                <Image src='/images/zarvya-logo.webp' width={120} height={82} alt="zarvya-logo" className="img-fluid" />
                                            </div> 
                                            <div className="account-form p-4">
                                                <h4>Login to Zarvya Handicrafts Admin</h4>
                                                <p>Enter your email address and password to access account.</p>
                                                <form>
                                                    <div className="form-group mb-3">
                                                        <label className="form-label">Email address*</label>
                                                        <input name="userEmail" placeholder="Enter your email" type="email" className="form-control" />
                                                    </div>
                                                    <div className="form-group mb-4">
                                                        <label className="form-label">Password*</label>
                                                        <div className="input-group">
                                                            <input name="userPassword" placeholder="Enter your password" className="form-control" type={showPassword ? 'text' : 'password'} />
                                                            <div  className={`input-group-text ${
                                                                showPassword ? 'show-password' : ''
                                                            }`}>
                                                                <span className="password-eye" onClick={() => {
                                                                    setShowPassword(!showPassword)
                                                                }}></span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="button-group">
                                                        <button type="submit" className="custom-btn btn">Sign In</button>
                                                    </div>
                                                </form>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}