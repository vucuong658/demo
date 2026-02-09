export default function Home() {
    const products = [
        { id: 1, name: 'Laptop Gaming Pro', price: '25.990.000đ', img: 'https://via.placeholder.com/300x200' },
        { id: 2, name: 'PC Văn Phòng', price: '12.500.000đ', img: 'https://via.placeholder.com/300x200' },
        { id: 3, name: 'Màn hình 24 inch', price: '3.990.000đ', img: 'https://via.placeholder.com/300x200' },
        { id: 4, name: 'Bàn phím cơ RGB', price: '1.290.000đ', img: 'https://via.placeholder.com/300x200' },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero */}
            <section className="bg-blue-600 text-white py-16 px-4 text-center">
                <h1 className="text-4xl font-bold mb-4">Cửa hàng máy tính uy tín</h1>
                <p className="mb-6">Chuyên cung cấp laptop, PC, phụ kiện chính hãng giá tốt</p>
                <button className="bg-white text-blue-600 px-6 py-2 rounded-2xl shadow">Xem sản phẩm</button>
            </section>

            {/* Products */}
            <section className="max-w-6xl mx-auto p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {products.map((p) => (
                    <div key={p.id} className="bg-white rounded-2xl shadow p-3">
                        <img src={p.img} className="w-full rounded-xl mb-2" />
                        <h3 className="font-semibold text-lg">{p.name}</h3>
                        <p className="text-red-600 font-bold mb-2">{p.price}</p>
                        <button className="w-full bg-blue-600 text-white py-1 rounded-xl">Mua ngay</button>
                    </div>
                ))}
            </section>

            {/* Footer */}
            <footer className="text-center py-6 text-gray-500">© 2025 Computer Shop</footer>
        </div>
    );
}
