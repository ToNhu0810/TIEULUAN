import React, { useState } from "react";
import styled from "styled-components";

import xuong from "../../assets/xuong.png";
import thankinh from "../../assets/thankinh.png";
import tieuhoa from "../../assets/tieuhoa.png";
import timmach from "../../assets/timmach.png";
import taimuihong from "../../assets/taimuihong.png";

const cardWidth = 285;
const cardGap = 24;
const visibleCount = 3;
const sliderWidth = cardWidth * visibleCount + cardGap * (visibleCount - 1);

const Container = styled.div`
  max-width: 900px;
  margin: 0 auto;
  padding: 0px 40px;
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
  color: #43848dff;
  background-color: #8ae8f5ff;
  border-radius: 10px;
  padding: 4px 5px;
  font-weight: 600;
  font-size: 17px;
  text-decoration: none;
  cursor: pointer;

  &:hover {
    background-color: #7ad3dfff;
    text-decoration: none;
  }
`;

/* OUTER holds arrows (visible) */
const SliderOuter = styled.div`
  width: ${sliderWidth}px;
  margin: 0 auto;
  position: relative;
  overflow: visible; /* so arrows placed outside viewport remain visible */
`;

/* VIEWPORT hides overflowing cards (so we only ever see exactly visibleCount cards) */
const SliderViewport = styled.div`
  width: ${sliderWidth}px;
  overflow: hidden;
`;

const SliderWrapper = styled.div`
  position: relative;
  width: 100%;
`;

const Track = styled.div<{ translateX: number }>`
  display: flex;
  gap: ${cardGap}px;
  transition: transform 0.4s ease;
  transform: translateX(${(p) => p.translateX}px);
  box-sizing: border-box;
`;

const SpecialtyCard = styled.div`
  width: ${cardWidth}px;
  flex-shrink: 0;
  background: #fff;
  border: 1px solid #e8eaf1;
  border-radius: 12px;
  padding: 20px;
  text-align: center;
  cursor: pointer;
  box-sizing: border-box; /* ensure border/padding included in width */

  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    transform: translateY(-3px);
    transition: all 0.25s ease;
  }
`;

const Image = styled.img`
  width: 100%;
  max-width: 180px;
  height: auto;
  margin: 0 auto 12px;
  display: block;
`;

const SpecialtyName = styled.div`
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
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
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

const specialties = [
  { name: "Cơ Xương Khớp", imgSrc: xuong },
  { name: "Thần kinh", imgSrc: thankinh },
  { name: "Tiêu hóa", imgSrc: tieuhoa },
  { name: "Tim mạch", imgSrc: timmach },
  { name: "Tai - Mũi - Họng", imgSrc: taimuihong },
];

export const Specialties = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const maxIndex = Math.max(0, specialties.length - visibleCount);
  // translate distance per step = cardWidth + cardGap (gap used in Track)
  const translateX = -currentIndex * (cardWidth + cardGap);

  const prev = () => setCurrentIndex((i) => Math.max(i - 1, 0));
  const next = () => setCurrentIndex((i) => Math.min(i + 1, maxIndex));

  return (
    <Container>
      <TitleRow>
        <Title>Chuyên khoa</Title>
        <ViewMore href="#">Xem thêm</ViewMore>
      </TitleRow>

      <SliderOuter>
        <Arrow position="left" onClick={prev} disabled={currentIndex === 0}>
          ‹
        </Arrow>

        <SliderViewport>
          <SliderWrapper>
            <Track translateX={translateX}>
              {specialties.map(({ name, imgSrc }, index) => (
                <SpecialtyCard key={index}>
                  <Image src={imgSrc} alt={name} />
                  <SpecialtyName>{name}</SpecialtyName>
                </SpecialtyCard>
              ))}
            </Track>
          </SliderWrapper>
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
