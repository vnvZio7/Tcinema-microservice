// emailService.js
require("dotenv").config();
import axios from "axios";
const nodemailer = require("nodemailer");
// Tạo transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});
const sendEmail = async (req, res) => {
  const response = req.body;
  if (response) {
    const booking = response.data;
    const showtimes = await axios.post(
      `http://api-gateway:8080/api/showtimes/by-ids`,
      {
        ids: booking.showtime_id,
      }
    );
    const showtime = showtimes.data.showtimes[0];
    const movies = await axios.get(
      `http://api-gateway:8080/api/movies/${showtime.movie_id}`
    );
    const movie = movies.data.movie;

    const rooms = await axios.get(
      `http://api-gateway:8080/api/rooms/${showtime.room_id}`
    );
    const room = rooms.data;
    const cinemas = await axios.get(
      `http://api-gateway:8080/api/cinemas/${room.cinema_id}`
    );
    const cinema = cinemas.data;
    const users = await axios.get(
      `http://api-gateway:8080/api/users/${booking.user_id}`
    );
    const user = users.data;
    const movieName = movie.title;
    const cinemaName = cinema.name;
    const showTime = showtime.show_date + " " + showtime.start_time;
    const seatNumbers = booking.booking_seats;
    const ticketsNumber = booking.booking_seats.length;
    const roomName = room.name;
    const snacks = booking.booking_snacks.map((e) => e.name);
    // const to = "ngocvan01692816836@gmail.com";
    const to = user.email;
    const subject = "Xác nhận thanh toán thành công";
    const html = `
      <h2>Thanh toán thành công</h2>
      <p>Xin chào,</p>
      <p>Bạn đã thanh toán thành công cho vé xem phim <strong>${movieName}</strong>.</p>
      <p><strong>Mã đơn:</strong> ${booking._id}</p>
      <p><strong>Rạp:</strong> ${cinemaName}</p>
      <p><strong>Phòng:</strong> ${roomName}</p>
      <p><strong>Suất chiếu:</strong> ${showTime}</p>
      <p><strong>Số vé:</strong> ${ticketsNumber}</p>
      <p><strong>Số  Ghế:</strong> ${seatNumbers.join(", ")}</p>
      <p><strong>Thức ăn kèm:</strong> ${snacks.join(", ")}</p>
      <p><strong>Số tiền thanh toán:</strong> ${booking.total_price.toLocaleString()} VNĐ</p>
      
      <p><strong>Người đặt vé:</strong> ${user.fullname}</p>
      <p><strong>Email:</strong> ${user.email}</p>
      
      <p>Vé của bạn đã được xác nhận. Vui lòng kiểm tra email hoặc đăng nhập vào tài khoản để xem chi tiết.</p>
      <p>Chúc bạn xem phim vui vẻ!</p>
      <p>Cảm ơn bạn đã sử dụng dịch vụ của chúng tôi!</p>
    `;
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to,
      subject,
      html,
    };

    try {
      const info = await transporter.sendMail(mailOptions);
      console.log("✅ Email đã gửi:", info.response);
      res.json({ success: true, info });
    } catch (error) {
      console.error("❌ Lỗi khi gửi email:", error);
      res.json({ success: false, error });
    }
  }
};

module.exports = sendEmail;
