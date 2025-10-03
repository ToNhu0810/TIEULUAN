import React from "react";
import styled from "styled-components";
import {
  FaHospital,
  FaMobileAlt,
  FaClipboardList,
  FaVial,
  FaBrain,
  FaTooth,
  FaNotesMedical,
  FaHeartbeat,
  FaProcedures,
  FaUserMd,
} from "react-icons/fa";

const Container = styled.div`
  background: #fff;
  padding: 24px 40px;
  max-width: 900px;
  margin: 0 auto;

  @media (max-width: 768px) {
    padding: 22px;
  }
`;

const Section = styled.div`
  margin-bottom: 20px;
`;

const SectionTitle = styled.h2`
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 24px;
  color: #222;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ServiceCard = styled.div`
  display: flex;
  align-items: center;
  padding: 14px 20px;
  background-color: #f5fafd;
  border-radius: 12px;
  cursor: pointer;
  transition: box-shadow 0.3s ease;
  border: 1px solid #ddd;

  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    border-color: #d1e9ff;
  }
`;

const IconWrapper = styled.div`
  font-size: 24px;
  margin-right: 16px;
  color: ${(props) => props.color};
`;

const Text = styled.div`
  font-size: 16px;
  color: #333;
  font-weight: 500;
`;

const fullServicesItems = [
  { icon: FaHospital, text: "Khám Chuyên khoa", color: "#007bff" }, // xanh dương
  { icon: FaMobileAlt, text: "Khám từ xa", color: "#28a745" }, // xanh lá
  { icon: FaClipboardList, text: "Khám tổng quát", color: "#17a2b8" }, // xanh biển nhạt
  { icon: FaVial, text: "Xét nghiệm y học", color: "#ffc107" }, // vàng
  { icon: FaBrain, text: "Sức khỏe tinh thần", color: "#6f42c1" }, // tím
  { icon: FaTooth, text: "Khám nha khoa", color: "#e83e8c" }, // hồng
  { icon: FaProcedures, text: "Gói Phẫu thuật", color: "#fd7e14" }, // cam
  { icon: FaHeartbeat, text: "Sống khỏe Tiểu đường", color: "#dc3545" }, // đỏ
  { icon: FaNotesMedical, text: "Bài Test Sức khỏe", color: "#20c997" }, // xanh ngọc
  { icon: FaUserMd, text: "Y tế gần bạn", color: "#106ef2ff" }, // tím đậm
];

export const Services = () => {
  return (
    <Container>
      <Section>
        <SectionTitle>Dịch vụ toàn diện</SectionTitle>
        <Grid>
          {fullServicesItems.map(({ icon: Icon, text, color }, index) => (
            <ServiceCard key={index}>
              <IconWrapper color={color}>
                <Icon />
              </IconWrapper>
              <Text>{text}</Text>
            </ServiceCard>
          ))}
        </Grid>
      </Section>
    </Container>
  );
};
