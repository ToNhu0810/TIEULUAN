import React, { useState } from "react";
import styled from "styled-components";

// import hình bác sĩ
import doctor1 from "../../assets/doctor1.png";
import doctor2 from "../../assets/doctor2.png";
import doctor3 from "../../assets/doctor3.png";
import doctor4 from "../../assets/doctor4.png";
import doctor5 from "../../assets/doctor5.png";
import doctor6 from "../../assets/doctor6.png";

const cardWidth = 210;
const cardGap = 10;
const visibleCount = 4;
const sliderWidth = cardWidth * visibleCount + cardGap * (visibleCount - 1);

const Container = styled.div`
  max-width: 870px;
  margin: 0 auto;
  padding: 20px 20px;
  background: #eaf9fa;
  border-radius: 12px;
  margin-top: 40px;
`;

const TitleRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 28px;
`;

const Title = styled.h3`
  font-weight: 600;
  font-size: 20px;
`;

const ViewMore = styled.a`
  color: #43848dff;
  background-color: #8ae8f5ff;
  border-radius: 10px;
  padding: 4px 10px;
  font-weight: 600;
  font-size: 16px;
  cursor: pointer;
  text-decoration: none;

  &:hover {
    background-color: #7ad3dfff;
  }
`;

const SliderOuter = styled.div`
  width: 100%;
  margin: 0 auto;
  position: relative;
`;

const SliderViewport = styled.div`
  width: 100%;
  overflow: hidden;
`;

const Track = styled.div<{ translateX: number }>`
  display: flex;
  gap: ${cardGap}px;
  transition: transform 0.4s ease;
  transform: translateX(${(p) => p.translateX}px);
`;

const DoctorCard = styled.div`
  width: ${cardWidth}px;
  flex-shrink: 0;
  text-align: center;
`;

const Avatar = styled.img`
  width: 180px;
  height: 180px;
  border-radius: 50%;
  object-fit: cover;
  margin-bottom: 12px;
`;

const DoctorName = styled.div`
  font-weight: 600;
  font-size: 16px;
  margin-bottom: 4px;
`;

const Specialty = styled.div`
  font-size: 14px;
  color: #666;
`;

const Arrow = styled.button<{ position: "left" | "right" }>`
  position: absolute;
  top: 50%;
  ${(p) => (p.position === "left" ? "left: -60px;" : "right: -60px;")}
  transform: translateY(-50%);
  background: #fff;
  border: 1px solid #ddd;
  border-radius: 50%;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 5;
  font-size: 20px;
  color: #333;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);

  &:hover {
    background: #f5f5f5;
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

const doctors = [
  { name: "ThS.BS Nguyễn Thị A", specialty: "Thần Kinh", img: doctor1 },
  { name: "BSCKII Lê Văn B", specialty: "Hô Hấp - Phổi", img: doctor2 },
  { name: "PGS.TS.BS Nguyễn Văn C", specialty: "Bệnh Viêm Gan", img: doctor3 },
  { name: "TS.BS Phạm Thị D", specialty: "Tim Mạch", img: doctor4 },
  {
    name: "TS.BS Nguyễn Văn D",
    specialty: "Cơ Xương Khớp, Chấn Thương Chỉnh Hình",
    img: doctor5,
  },
  { name: "TS.BS Nguyễn Thị T", specialty: "Tiêu Hóa", img: doctor6 },
];

export const FeaturedDoctors = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const visibleCount = Math.floor((900 + cardGap) / (cardWidth + cardGap));
  const maxIndex = Math.max(0, doctors.length - visibleCount);
  const translateX = -currentIndex * (cardWidth + cardGap);

  const prev = () => setCurrentIndex((i) => Math.max(i - 1, 0));
  const next = () => setCurrentIndex((i) => Math.min(i + 1, maxIndex));

  return (
    <Container>
      <TitleRow>
        <Title>Bác sĩ nổi bật</Title>
        <ViewMore href="#">Xem thêm</ViewMore>
      </TitleRow>

      <SliderOuter>
        <Arrow position="left" onClick={prev} disabled={currentIndex === 0}>
          ‹
        </Arrow>

        <SliderViewport>
          <Track translateX={translateX}>
            {doctors.map((d, i) => (
              <DoctorCard key={i}>
                <Avatar src={d.img} alt={d.name} />
                <DoctorName>{d.name}</DoctorName>
                <Specialty>{d.specialty}</Specialty>
              </DoctorCard>
            ))}
          </Track>
        </SliderViewport>

        <Arrow
          position="right"
          onClick={next}
          disabled={currentIndex === maxIndex}
        >
          ›
        </Arrow>
      </SliderOuter>
    </Container>
  );
};
