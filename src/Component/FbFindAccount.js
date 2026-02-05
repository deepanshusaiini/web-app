import React, { useState } from 'react';
function FbFindAccount() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [emailinput, setEmailInput] = useState('');


    return (
        <div className='find-container'>
            <div className='header'>
                <h1 className='fb-logo'>facebook</h1>
                <div className='find-login'>

                    <input
                        type='text'
                        placeholder='Email or phone'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    ></input>

                    <input
                        type='text'
                        placeholder='Password'
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    ></input>

                    <button className='find-login-btn'>Log in</button>

                    <a className='forgot-link'>Forgotten password?</a>
                </div>
            </div>


            <div className='find-account-box'>
                <h1>Find Your Account</h1>
                <hr />

                <strong>Please enter your email address or mobile number to seacrh for your account.</strong>
                <input
                    type='email'
                    placeholder='Email address or mobile number'
                    value={emailinput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className='input-field'
                ></input>

                <div className='button-group'>
                    <button className='cancel-btn'>Cancel</button>
                    <button className='search-btn'>Search</button>

                </div>
            </div>
        </div>
    )
}
export default FbFindAccount;