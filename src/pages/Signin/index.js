import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function SignIn() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!email || !password) {
            setError('Vui lòng nhập đầy đủ thông tin');
            return;
        }

        setError('');
        console.log({ email, password });
    };

    return (
        <section className="min-h-screen flex items-center justify-center px-4 py-12 bg-zinc-950 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-950/50 via-zinc-950 to-fuchsia-950/30" />
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-fuchsia-600/20 rounded-full blur-3xl animate-pulse delay-1000" />

            <div className="relative z-10 w-full max-w-md">
                {/* Header */}
                <div className="text-center mb-10 animate-fade-in">
                    <h1 className="text-4xl font-bold text-white mb-3">
                        <span>Chào mừng </span>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">
                            trở lại
                        </span>
                    </h1>
                    <p className="text-zinc-400">Đăng nhập để tiếp tục hành trình của bạn</p>
                </div>

                {/* Form */}
                <div className="bg-zinc-900/50 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 shadow-2xl shadow-violet-950/20 animate-slide-up">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="text-center">
                            <h1 className="text-4xl font-bold text-white mb-3">sign in</h1>
                        </div>
                        {/* Email */}
                        <div>
                            <label className="text-sm font-medium text-zinc-300 block mb-2">Email</label>
                            <input
                                id="email"
                                type="email"
                                name="email"
                                placeholder="email@example.com"
                                autoComplete="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-zinc-800/80 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-violet-500"
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <label className="text-sm font-medium text-zinc-300">Mật khẩu</label>
                                <Link to="/forgot-password" className="text-sm text-violet-400 hover:text-violet-300">
                                    Quên mật khẩu?
                                </Link>
                            </div>

                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    placeholder="••••••••"
                                    autoComplete="current-password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-zinc-800/80 border border-white/10 rounded-xl px-4 py-3 pr-12 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-violet-500"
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

                        {/* Remember */}
                        <div className="flex items-center gap-3">
                            <input
                                type="checkbox"
                                className="w-5 h-5 rounded bg-zinc-800 border-white/10 text-violet-600 focus:ring-violet-500"
                            />
                            <span className="text-sm text-zinc-400 cursor-pointer">Ghi nhớ đăng nhập</span>
                        </div>

                        {error && <p className="text-red-400 text-sm">{error}</p>}

                        {/* Submit */}
                        <button
                            type="submit"
                            className="w-full relative overflow-hidden bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-xl py-4 text-white font-semibold hover:opacity-90 transition"
                        >
                            Đăng nhập
                        </button>
                    </form>

                    {/* Footer */}
                    <p className="text-center text-zinc-500 text-sm mt-8">
                        Chưa có tài khoản?{' '}
                        <Link to="/signup" className="text-violet-400 hover:underline">
                            Đăng ký
                        </Link>
                    </p>
                </div>
            </div>
        </section>
    );
}

export default SignIn;
