import React from "react";

const google = () => {
    window.open("http://localhost:5000/auth/google", "_self");
};

const facebook = () => {};

const github = () => {
    window.open("http://localhost:5000/auth/github", "_self");
};
function Login() {
  return (
    <div className="login">
      <h1 className="loginTitle">Choississez une méthode de connexion</h1>
      <div className="wrapper">
        <div className="left">
            <div className="center">
                <button onClick={google} className="loginButton google">
                    <img src="assets/google.png" alt="" className="icon" />
                    Google
                </button>
                <button onClick={facebook} className="loginButton facebook">
                    <img src="assets/facebook.png" alt="" className="icon" />
                    Facebook
                </button>
                <button onClick={github} className="loginButton github">
                    <img src="assets/github.png" alt="" className="icon" />
                    GitHub
                </button>
            </div>
        </div>
        <div className="center">
            <div className="line"/>
            <div className="or">OR</div>
            
        </div>
        <div className="right">
            <h1 className="loginTitle">Nouveau ici ?</h1>
            <input type="text" placeholder="Nom d'utilisateur" className="loginInput" />
            <input type="text" placeholder="Email" className="loginInput" />
            <button className="submit">Login</button>
        </div>
      </div>
    </div>
  );
}

export default Login;
