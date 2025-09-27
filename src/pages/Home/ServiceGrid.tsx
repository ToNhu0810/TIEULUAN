import styled from "styled-components";
import { FiCalendar, FiVideo, FiUser, FiShoppingBag, FiBriefcase } from "react-icons/fi";
import { FaStethoscope } from "react-icons/fa6";

const Grid = styled.section`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 20px;
  max-width: 1000px;
  margin: 40px auto;
  padding: 0 20px;

  .card {
    background: #fff;
    border-radius: 16px;
    padding: 24px 20px;
    text-align: center;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
    transition: 0.2s ease;
    cursor: pointer;

    &:hover {
      transform: translateY(-4px);
      box-shadow: 0 6px 14px rgba(0, 0, 0, 0.08);
    }

    svg {
      font-size: 42px;
      color: #00a6e9; 
      margin-bottom: 12px;
    }

    p {
      font-size: 15px;
      font-weight: 500;
      color: #0d1b2a;
    }
  }
`;

export const ServiceGrid = () => {
  const services = [
    { icon: <FiCalendar />, text: "Đặt khám tại cơ sở" },
    { icon: <FaStethoscope />, text: "Đặt khám chuyên khoa" },
   // { icon: <FiVideo />, text: "Gọi video với bác sĩ" },
    { icon: <FiUser />, text: "Đặt khám theo bác sĩ" },
    { icon: <FiShoppingBag />, text: "Mua thuốc" },
    { icon: <FiBriefcase />, text: "Khám doanh nghiệp" },
  ];

  return (
    <Grid>
      {services.map((s, i) => (
        <div className="card" key={i}>
          {s.icon}
          <p>{s.text}</p>
        </div>
      ))}
    </Grid>
  );
};
