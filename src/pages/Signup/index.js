import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function SignUp() {
    const navigate = useNavigate();

    // State cho form
    const [form, setForm] = useState({
        name: '',
        email: '',
        password: '',
        confirm: '',
    });

    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Kiểm tra thông tin đầy đủ
        if (!form.name || !form.email || !form.password || !form.confirm) {
            setError('Vui lòng nhập đầy đủ thông tin');
            return;
        }

        // Kiểm tra mật khẩu khớp nhau
        if (form.password !== form.confirm) {
            setError('Mật khẩu xác nhận không khớp');
            return;
        }

        setError('');
        // Giả lập đăng ký thành công
        console.log('Dữ liệu đăng ký:', form);

        // Chuyển hướng sang trang đăng nhập
        navigate('/signin');
    };

    return (
        <section className="min-h-screen flex items-center justify-center px-4 py-12 bg-zinc-950 relative overflow-hidden">
            {/* Background Decor (Giữ nguyên từ Signin để đồng bộ) */}
            <div className="absolute inset-0 bg-gradient-to-br from-violet-950/50 via-zinc-950 to-fuchsia-950/30" />
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-fuchsia-600/20 rounded-full blur-3xl animate-pulse delay-1000" />

            <div className="relative z-10 w-full max-w-md">
                {/* Header */}
                <div className="text-center mb-10 animate-fade-in">
                    <h1 className="text-4xl font-bold text-white mb-3">
                        <span>Tham gia </span>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">
                            ngay bây giờ
                        </span>
                    </h1>
                    <p className="text-zinc-400">Tạo tài khoản để bắt đầu trải nghiệm</p>
                </div>

                {/* Form Container */}
                <div className="bg-zinc-900/50 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 shadow-2xl shadow-violet-950/20 animate-slide-up">
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="text-center">
                            <h2 className="text-2xl font-semibold text-white mb-6 uppercase tracking-wider">Đăng ký</h2>
                        </div>

                        {/* Họ tên */}
                        <div>
                            <label className="text-sm font-medium text-zinc-300 block mb-2">Họ tên</label>
                            <input
                                name="name"
                                type="text"
                                placeholder="Nguyễn Văn A"
                                value={form.name}
                                onChange={handleChange}
                                className="w-full bg-zinc-800/80 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-violet-500 transition"
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label className="text-sm font-medium text-zinc-300 block mb-2">Email</label>
                            <input
                                name="email"
                                type="email"
                                placeholder="email@example.com"
                                value={form.email}
                                onChange={handleChange}
                                className="w-full bg-zinc-800/80 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-violet-500 transition"
                            />
                        </div>

                        {/* Mật khẩu */}
                        <div>
                            <label className="text-sm font-medium text-zinc-300 block mb-2">Mật khẩu</label>
                            <div className="relative">
                                <input
                                    name="password"
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="••••••••"
                                    value={form.password}
                                    onChange={handleChange}
                                    className="w-full bg-zinc-800/80 border border-white/10 rounded-xl px-4 py-3 pr-12 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-violet-500 transition"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-200"
                                >
                                    {showPassword ? '🙈' : '👁️'}
                                </button>
                            </div>
                        </div>

                        {/* Nhập lại mật khẩu */}
                        <div>
                            <label className="text-sm font-medium text-zinc-300 block mb-2">Xác nhận mật khẩu</label>
                            <input
                                name="confirm"
                                type={showPassword ? 'text' : 'password'}
                                placeholder="••••••••"
                                value={form.confirm}
                                onChange={handleChange}
                                className="w-full bg-zinc-800/80 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-violet-500 transition"
                            />
                        </div>

                        {/* Hiển thị lỗi */}
                        {error && (
                            <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-3">
                                <p className="text-red-400 text-sm text-center">{error}</p>
                            </div>
                        )}

                        {/* Nút Submit */}
                        <button
                            type="submit"
                            className="w-full relative overflow-hidden bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-xl py-4 text-white font-semibold hover:opacity-90 transition shadow-lg shadow-violet-600/20 active:scale-[0.98]"
                        >
                            Tạo tài khoản
                        </button>
                    </form>

                    {/* Footer */}
                    <p className="text-center text-zinc-500 text-sm mt-8">
                        Đã có tài khoản?{' '}
                        <Link to="/signin" className="text-violet-400 font-medium hover:underline">
                            Đăng nhập
                        </Link>
                    </p>
                </div>
            </div>
        </section>
    );
}

export default SignUp;