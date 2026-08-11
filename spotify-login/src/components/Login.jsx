import "../styles/Login.css"
import spotifyIcon from "../assets/g12.svg";

import Apple from "../assets/Apple.svg";
import Apple2 from "../assets/Subtract (1).png";

import Google from "../assets/Google.svg";
import Google2 from "../assets/Subtract (2).png";

import X from "../assets/X.svg";
import X2 from "../assets/Subtract (3).png";

function Login() {
    return(
        <div className="page">
            <div className="login-card">
                <div className="spotify-logo">
                    <img src= {spotifyIcon} alt="Spotify"/>
                </div>
                <div className="life">
                    <h1>LIFE IS WASTED ON THE LIVING</h1>
                    </div>
                

                <div className="sing-in">
                    <div>Sing in</div>
                    <div>with</div>
                </div>

                    <div className="social-buttons-border">
                        <div className="social-buttons">

                            <a href="" className="apple-button">
                                <img className="apple apple-normal" src={Apple} alt="Apple" />
                                <img className="apple apple-hover" src={Apple2} alt="Apple" />
                            </a>     

                             <a href="" className="apple-button">
                                <img className="apple apple-normal" src={Google} alt="Apple" />
                                <img className="apple apple-hover" src={Google2} alt="Apple" />
                            </a>     


                             <a href="" className="apple-button">
                                <img className="apple apple-normal" src={X} alt="Apple" />
                                <img className="apple apple-hover" src={X2} alt="Apple" />
                            </a>     

                        </div>
                    </div>
               


            </div>
        </div>
    )
}
export default Login;