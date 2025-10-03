import React, { useState } from "react";
import styled from "styled-components";

// import hình minh họa
import thankinh from "../../assets/thankinhtuxa.png";
import timmach from "../../assets/timmachtuxa.png";
import tieuhoa from "../../assets/tieuhoatuxa.png";
import coxuongkhop from "../../assets/coxuongkhoptuxa.png";
import tamly from "../../assets/trilieutamlituxa.png";

const cardWidth = 285;
const cardGap = 24;
const visibleCount = 3;
const sliderWidth = cardWidth * visibleCount + cardGap * (visibleCount - 1);

const Container = styled.div`
  max-width: 900px;
  margin: 0 auto;
  padding: 25px 20px;
`;

const TitleRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
`;

const Title = styled.h3`
  font-weight: 600;
  font-size: 20px;
`;

const ViewMore = styled.a`
  color: #43848d;
  background-color: #8ae8f5;
  border-radius: 10px;
  padding: 4px 10px;
  font-weight: 600;
  font-size: 16px;
  text-decoration: none;
  cursor: pointer;

  &:hover {
    background-color: #7ad3df;
  }
`;

const SliderOuter = styled.div`
  width: ${sliderWidth}px;
  margin: 0 auto;
  position: relative;
  overflow: visible;
`;

const SliderViewport = styled.div`
  width: ${sliderWidth}px;
  overflow: hidden;
`;

const Track = styled.div<{ translateX: number }>`
  display: flex;
  gap: ${cardGap}px;
  transition: transform 0.4s ease;
  transform: translateX(${(p) => p.translateX}px);
`;

const Card = styled.div`
  width: ${cardWidth}px;
  flex-shrink: 0;
  background: #fff;
  border: 1px solid #e8eaf1;
  border-radius: 12px;
  padding: 16px;
  text-align: center;
  position: relative;
  box-sizing: border-box;
`;

const Image = styled.img`
  width: 100%;
  max-width: 200px;
  margin: 24px auto 16px;
  display: block;
`;

const CardTitle = styled.div`
  font-weight: 500;
  font-size: 16px;
  color: #222;
`;

const Arrow = styled.button<{ position: "left" | "right" }>`
  position: absolute;
  top: 50%;
  ${(p) => (p.position === "left" ? "left: -48px;" : "right: -48px;")}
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
  z-index: 10;
  font-size: 20px;
  color: #333;

  &:hover {
    background: #f5f5f5;
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

const consultations = [
  { name: "Tư vấn, trị liệu Tâm lý từ xa", imgSrc: tamly },
  { name: "Sức khỏe tâm thần từ xa", imgSrc: thankinh },
  { name: "Bác sĩ Cơ-Xương-Khớp từ xa", imgSrc: coxuongkhop },
  { name: "Bác sĩ Tim mạch từ xa", imgSrc: timmach },
  { name: "Bác sĩ Tiêu hóa từ xa", imgSrc: tieuhoa },
];

export const RemoteConsultation = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const maxIndex = Math.max(0, consultations.length - visibleCount);
  const translateX = -currentIndex * (cardWidth + cardGap);

  const prev = () => setCurrentIndex((i) => Math.max(i - 1, 0));
  const next = () => setCurrentIndex((i) => Math.min(i + 1, maxIndex));

  return (
    <Container>
      <TitleRow>
        <Title>Khám từ xa</Title>
        <ViewMore href="#">Xem thêm</ViewMore>
      </TitleRow>

      <SliderOuter>
        <Arrow position="left" onClick={prev} disabled={currentIndex === 0}>
          ‹
        </Arrow>

        <SliderViewport>
          <Track translateX={translateX}>
            {consultations.map(({ name, imgSrc }, index) => (
              <Card key={index}>
                <Image src={imgSrc} alt={name} />
                <CardTitle>{name}</CardTitle>
              </Card>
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
