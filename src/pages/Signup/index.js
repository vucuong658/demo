import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function SignUp() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: '',
        email: '',
        password: '',
        confirm: '',
    });

    const [error, setError] = useState('');

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!form.name || !form.email || !form.password) {
            setError('Vui lòng nhập đầy đủ thông tin');
            return;
        }

        if (form.password !== form.confirm) {
            setError('Mật khẩu không khớp');
            return;
        }

        // GIẢ LẬP đăng ký thành công
        console.log(form);

        // đăng ký xong → sang sign in
        navigate('/signin');
    };

    return (
        <div style={{ width: 400, margin: '20px auto' }}>
            <h2>Sign Up</h2>

            <form onSubmit={handleSubmit}>
                <div>
                    <input name="name" placeholder="Họ tên" value={form.name} onChange={handleChange} />
                </div>

                <div>
                    <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
                </div>

                <div>
                    <input
                        name="password"
                        type="password"
                        placeholder="Mật khẩu"
                        value={form.password}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <input
                        name="confirm"
                        type="password"
                        placeholder="Nhập lại mật khẩu"
                        value={form.confirm}
                        onChange={handleChange}
                    />
                </div>

                {error && <p style={{ color: 'red' }}>{error}</p>}

                <button type="submit">Đăng ký</button>
            </form>

            <p>
                Đã có tài khoản? <Link to="/signin">Đăng nhập</Link>
            </p>
        </div>
    );
}

export default SignUp;
