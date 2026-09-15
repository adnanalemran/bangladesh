// src/data/pages/index.js
// ঐতিহাসিক নিবন্ধ উপাত্তের কেন্দ্রীয় রেজিস্ট্রি

import neolithicData from "./neolithicData";
import bronzeAgeData from "./bronzeAgeData";

const pagesMap = {
  [neolithicData.slug]: neolithicData,
  [bronzeAgeData.slug]: bronzeAgeData,
};

export function getPageBySlug(slug) {
  return pagesMap[slug] || null;
}

export function getAllPages() {
  return Object.values(pagesMap);
}

export default pagesMap;
