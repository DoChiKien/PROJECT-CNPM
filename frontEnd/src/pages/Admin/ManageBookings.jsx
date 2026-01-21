import { useEffect, useState } from "react";
import axios from "axios";

const ManageBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  // Hàm lấy danh sách Booking
  const fetchBookings = async () => {
    try {
      // Backend cần có route GET /api/bookings trả về toàn bộ đơn
      const res = await axios.get("http://localhost:5001/api/bookings", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setBookings(res.data);
    } catch (err) {
      console.error("Lỗi lấy booking:", err);
      // Nếu chưa có API thì dùng data giả để test giao diện
      // setBookings(mockData); 
    } finally {
      setLoading(false);
    }
  };

  // Format ngày tháng cho đẹp (dd/mm/yyyy)
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("vi-VN");
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  if (loading) return <div className="p-8">Đang tải danh sách đơn đặt...</div>;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Quản Lý Đặt Phòng</h2>

      {bookings.length === 0 ? (
        <p className="text-gray-500 text-center py-4">Chưa có đơn đặt phòng nào.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-orange-100 border-b border-orange-200 text-orange-800 uppercase text-sm">
                <th className="py-3 px-4">Mã Đơn</th>
                <th className="py-3 px-4">Khách Hàng</th>
                <th className="py-3 px-4">Khách Sạn / Phòng</th>
                <th className="py-3 px-4">Ngày Check-in</th>
                <th className="py-3 px-4">Ngày Check-out</th>
                <th className="py-3 px-4">Tổng Tiền</th>
              </tr>
            </thead>
            <tbody className="text-gray-700 text-sm">
              {bookings.map((item) => (
                <tr key={item._id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 font-mono text-xs">{item._id.slice(-6).toUpperCase()}</td>
                  
                  {/* Kiểm tra null trước khi hiện tên khách để tránh lỗi crash */}
                  <td className="py-3 px-4 font-medium">
                    {item.user?.username || item.userName || "Khách vãng lai"}
                  </td>
                  
                  <td className="py-3 px-4">
                    {item.hotel?.name || item.room?.title || "Phòng VIP"}
                  </td>

                  <td className="py-3 px-4 text-blue-600">{formatDate(item.checkInDate || item.startDate)}</td>
                  <td className="py-3 px-4 text-red-600">{formatDate(item.checkOutDate || item.endDate)}</td>
                  
                  <td className="py-3 px-4 font-bold text-green-700">
                    {item.price?.toLocaleString()} VND
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManageBookings;