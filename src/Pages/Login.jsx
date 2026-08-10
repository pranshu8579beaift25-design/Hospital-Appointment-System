import "./Login.css"

function Login(){
    return(
        <div className="login-container">
            <div className="login-card">
                <div className="login-name">
                    <h1>🏥 Medibook</h1>
                </div>

                <div className="login-heading">
                    <h2>Welcome Back</h2>
                    <p>Sign in to continue Booking</p>
                </div>

                <form className="login-form">
                    <div className="login-group">
                        <label>Email Address</label>
                        <input type="email" placeholder="Enter your email" required/>
                    </div>

                    <div className="login-group">
                        <label>Passward</label>
                        <input type="password" placeholder="Enter your password" required/>
                    </div>
                    

                    <div className="log-2">
                        <label className="remember">
                            <input type="checkbox"/>
                            Remember me
                        </label>
                        <a href="#" className="forgot-password">Forgot Password?</a>
                    </div>

                    <button className="login-btn1">Login</button>

                    <div className="register-link">
                        <p>Don't have an account?
                            <a href="#"> Register</a>
                         </p>

                    </div>
                </form>
            </div>
        </div>
    )
}

export default Login;