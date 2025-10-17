import axios from "axios";
const getDataSePay = async (req, res) => {
  try {
    const { data } = await axios.get(
      "https://my.sepay.vn/userapi/bankaccounts/details/26008",
      {
        headers: {
          Authorization: `Bearer ${process.env.API_TOKEN}`,
        },
      }
    );
    res.json({ success: true, bankaccount: data.bankaccount });

    // res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
function isObjectId(str) {
  return /^[0-9a-fA-F]{24}$/.test(str);
}

const webhooks = async (req, res) => {
  const data = req.body;
  const code = data.content.split(" ").filter((e) => isObjectId(e))[0];

  try {
    const response = await axios.put(
      `http://api-gateway:8080/api/bookings/${code}`,
      {
        status: "success",
      }
    );

    try {
      const datas = await axios.post(`http://api-gateway:8080/api/email/`, {
        data: response.data.updatedBooking,
      });
    } catch (error) {
      return res
        .status(500)
        .json({ message: "Server error", error: error.message });
    }
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Server error", error: error.message });
  }
  return res.status(200).json({ success: true, message: "OK" });
};
module.exports = {
  getDataSePay,
  webhooks,
};
