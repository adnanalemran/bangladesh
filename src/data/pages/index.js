// src/data/pages/index.js
// ঐতিহাসিক নিবন্ধ উপাত্তের কেন্দ্রীয় রেজিস্ট্রি

import neolithicData from "./neolithicData";
import bronzeAgeData from "./bronzeAgeData";
import ironAgeData from "./ironAgeData";
import vangaData from "./vangaData";
import northernCultureData from "./northernCultureData";
import gangaridaiData from "./gangaridaiData";
import nandaDynastyData from "./nandaDynastyData";
import mauryaEmpireData from "./mauryaEmpireData";
import samatataKingdomData from "./samatataKingdomData";
import shungaKushanData from "./shungaKushanData";
import southwestSilkRoadData from "./southwestSilkRoadData";
import indoRomanTradeData from "./indoRomanTradeData";
import guptaEmpireData from "./guptaEmpireData";
import kamarupaKingdomData from "./kamarupaKingdomData";
import jaintiaKingdomData from "./jaintiaKingdomData";
import gaudaKingdomData from "./gaudaKingdomData";

const pagesMap = {
  [neolithicData.slug]: neolithicData,
  [bronzeAgeData.slug]: bronzeAgeData,
  [ironAgeData.slug]: ironAgeData,
  [vangaData.slug]: vangaData,
  [northernCultureData.slug]: northernCultureData,
  [gangaridaiData.slug]: gangaridaiData,
  [nandaDynastyData.slug]: nandaDynastyData,
  [mauryaEmpireData.slug]: mauryaEmpireData,
  [samatataKingdomData.slug]: samatataKingdomData,
  [shungaKushanData.slug]: shungaKushanData,
  [southwestSilkRoadData.slug]: southwestSilkRoadData,
  [indoRomanTradeData.slug]: indoRomanTradeData,
  [guptaEmpireData.slug]: guptaEmpireData,
  [kamarupaKingdomData.slug]: kamarupaKingdomData,
  [jaintiaKingdomData.slug]: jaintiaKingdomData,
  [gaudaKingdomData.slug]: gaudaKingdomData,
};

export function getPageBySlug(slug) {
  return pagesMap[slug] || null;
}

export function getAllPages() {
  return Object.values(pagesMap);
}

export default pagesMap;
