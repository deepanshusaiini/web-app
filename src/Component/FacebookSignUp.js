import React, { useState } from "react";
import { useLocation } from "react-router-dom";
function FacebookSignUp() {

    const [formData, setFormData] = useState({
        firstName: '', surName: '', day: '', month: '', year: '', gender: '', email: '', password: '',
    })
    const location = useLocation();
    const { email, password } = location.state || {}

    const days = Array.from({ length: 31 }, (_, i) => i + 1);

    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'
        , 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

    const currentYear = new Date().getFullYear();
    const years = Array.from({ length: 125 }, (_, i) =>currentYear - i);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }

    return (

        <div className='fullpage'>
            <h1 className='logo'>facebook</h1>
            <div className='signup-box'>
                <h2>Create a new account</h2>
                <p>it's quick and easy.</p>
                <hr></hr>

                <div className='input-group'>
                    <input
                        type='text'
                        placeholder='First name'
                        value={FormData.firstName}
                        onChange={handleChange}
                    />

                    <input
                        type='text'
                        placeholder='Surname'
                        value={FormData.surName}
                        onChange={handleChange}
                    />

                </div>

                <label className='dob'>Date of birth?</label>
                <div className='dob-group'>
                    <select
                        name='day'
                        value={formData.day}
                        onChange={handleChange}>

                        <option>Day</option>
                        {days.map((d) => (
                            <option key={d} value={d}>{d}</option>
                        ))}
                    </select>


                    <select
                        name='month'
                        value={formData.month}
                        onChange={handleChange}
                        placeholder='Mar'>

                        <option>Month</option>
                        {months.map((m) => (
                            <option  value={m}>{m}</option>
                        ))}
                    </select>



                    <select
                        name='year'
                        value={formData.year}
                        onChange={handleChange}>

                        <option>Year</option>
                        {years.map((y) => (
                            <option key={y} value={y}>{y}</option>
                        ))}
                    </select>
                </div>

                <label className='gen'>Gender</label>
                <div className='gender-group'>

                    <label>
                        <input
                            type='radio'
                            name='gender'
                            value='Female'
                            onChange={handleChange}></input>
                        Female
                    </label>


                    <label>
                        <input
                            type='radio'
                            name='gender'
                            value='male'
                            onChange={handleChange}></input>
                        Male
                    </label>

                    <label>
                        <input
                            type='radio'
                            name='gender'
                            value='custom'
                            onChange={handleChange}></input>
                        Custom
                    </label>
                </div>

                <input
                    type='text'
                    placeholder="Mobile number or email address"
                    value={FormData.email}
                    onChange={handleChange}
                >
                </input>


                <input
                    type='text'
                    placeholder='new password'
                    value={FormData.password}
                    onChange={handleChange}
                >
                </input>

                <p className='terms-text'>
                    People who use our service may have uploaded your contact information to Facebook.
                    <a>Learn more</a>
                </p>

                <p className='terms-text'>
                    By clicking Sign Up, you agree to our
                    <a> Terms</a> ,<a>Privacy Policy</a>, <a>and Cookies Policy</a>.
                    <a> Terms,Privacy Policy, and Cookies Policy</a>.
                    You may receive SMS notifications from us and can opt out at any time.
                </p>

                <button className="signup-btn">Sign Up</button>

                <p className='login-link'>
                    <a> Already have an account?</a>
                </p>

            </div>
        </div>
    )
} export default FacebookSignUp;