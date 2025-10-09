import React from 'react';
import style from './login.module.css';
const Login = () => {
    return (
        <>
            <form>
            <div className="form-group">
                    <label htmlFor="exampleInputEmail1">Email</label>
                    <input
                        type="email"
                        className="form-control"
                        id="exampleInputEmail1"
                        aria-describedby="emailHelp"
                    />
                  
                </div>
                <div className="form-group">
                    <label htmlFor="exampleInputPassword1">Senha</label>
                    <input
                        type="password"
                        className="form-control"
                        id="exampleInputPassword1"
                    />
                </div> <br />
                <button type="submit" className="btn btn-primary">
                    Entrar
                </button>
            </form>
        </>
    );
};

export default Login;