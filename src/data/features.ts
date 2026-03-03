import { Feature } from "@/types";
import { FaCar, FaTools, FaMoneyBillWave, FaHeadset } from "react-icons/fa";
import React from "react";

export const features: Feature[] = [
  {
    icon: React.createElement(FaCar),
    title: "Xe Mới Nhất",
    description: "Bộ sưu tập xe mới nhất từ các thương hiệu hàng đầu thế giới",
  },
  {
    icon: React.createElement(FaTools),
    title: "Bảo Hành Chính Hãng",
    description: "Bảo hành toàn diện từ nhà sản xuất với dịch vụ chuyên nghiệp",
  },
  {
    icon: React.createElement(FaMoneyBillWave),
    title: "Giá Tốt Nhất",
    description: "Giá cả cạnh tranh và nhiều chương trình ưu đãi hấp dẫn",
  },
  {
    icon: React.createElement(FaHeadset),
    title: "Tư Vấn 24/7",
    description: "Đội ngũ tư vấn chuyên nghiệp sẵn sàng hỗ trợ bạn mọi lúc",
  },
];
