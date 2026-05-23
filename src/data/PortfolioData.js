// Imports
import design1 from "../../assets/2d_3d_Design/2d_3d_1.png";
import design2 from "../../assets/2d_3d_Design/2d_3d_2.png";
import design3 from "../../assets/2d_3d_Design/2d_3d_3.png";
import design4 from "../../assets/2d_3d_Design/2d_3d_4.png";
import design5 from "../../assets/2d_3d_Design/2d_3d_5.png";
import design6 from "../../assets/2d_3d_Design/2d_3d_6.png";
import design7 from "../../assets/2d_3d_Design/2d_3d_7.png";
import design8 from "../../assets/2d_3d_Design/2d_3d_8.png";
import design9 from "../../assets/2d_3d_Design/2d_3d_9.png";
import design10 from "../../assets/2d_3d_Design/2d_3d_10.png";
import design11 from "../../assets/2d_3d_Design/2d_3d_11.png";
import design12 from "../../assets/2d_3d_Design/2d_3d_12.png";
import design13 from "../../assets/2d_3d_Design/2d_3d_13.png";
import design14 from "../../assets/2d_3d_Design/2d_3d_14.png";
import design15 from "../../assets/2d_3d_Design/2d_3d_15.png";
import design16 from "../../assets/2d_3d_Design/2d_3d_16.png";
import design17 from "../../assets/2d_3d_Design/2d_3d_17.png";
import design18 from "../../assets/2d_3d_Design/2d_3d_18.png";

import branding1 from "../../assets/brandingDesign/branding1.png";
import branding2 from "../../assets/brandingDesign/branding2.png";
import branding3 from "../../assets/brandingDesign/branding3.png";
import branding4 from "../../assets/brandingDesign/branding4.png";
import branding5 from "../../assets/brandingDesign/branding5.png";
import branding6 from "../../assets/brandingDesign/branding6.png";
import branding7 from "../../assets/brandingDesign/branding7.png";
import branding8 from "../../assets/brandingDesign/branding8.png";
import branding9 from "../../assets/brandingDesign/branding9.png";
import branding10 from "../../assets/brandingDesign/branding10.png";
import branding11 from "../../assets/brandingDesign/branding11.png";
import branding12 from "../../assets/brandingDesign/branding12.png";

import gaming1 from "../../assets/gamingDesign/gaming_design1.png";
import gaming2 from "../../assets/gamingDesign/gaming_design2.png";
import gaming3 from "../../assets/gamingDesign/gaming_design3.png";
import gaming4 from "../../assets/gamingDesign/gaming_design4.png";
import gaming5 from "../../assets/gamingDesign/gaming_design5.png";
import gaming6 from "../../assets/gamingDesign/gaming_design6.png";
import gaming7 from "../../assets/gamingDesign/gaming_design7.png";
import gaming8 from "../../assets/gamingDesign/gaming_design8.png";
import gaming9 from "../../assets/gamingDesign/gaming_design9.png";


import SoftwareDesign1 from "../../assets/softwareDesign/design1.png";
import SoftwareDesign2 from "../../assets/softwareDesign/design2.png";
import SoftwareDesign3 from "../../assets/softwareDesign/design3.png";
import SoftwareDesign4 from "../../assets/softwareDesign/design4.png";
import SoftwareDesign5 from "../../assets/softwareDesign/design5.png";
import SoftwareDesign6 from "../../assets/softwareDesign/design6.png";
import SoftwareDesign7 from "../../assets/softwareDesign/design7.png";
import SoftwareDesign8 from "../../assets/softwareDesign/design8.png";
import SoftwareDesign9 from "../../assets/softwareDesign/design9.png";
import SoftwareDesign10 from "../../assets/softwareDesign/design10.png";
import SoftwareDesign11 from "../../assets/softwareDesign/design11.png";


const designs = [
  design1, design2, design3, design4, design5, design6,
  design7, design8, design9, design10, design11, design12,
  design13, design14, design15, design16, design17, design18
];

const branding = [
  branding1, branding2, branding3, branding4, branding5, branding6,
  branding7, branding8, branding9, branding10, branding11, branding12
];

const gaming = [
  gaming1, gaming2, gaming3, gaming4, gaming5, gaming6,
  gaming7, gaming8, gaming9
];
const SoftwareDesign = [
  SoftwareDesign1,
  SoftwareDesign2,
  SoftwareDesign3,
  SoftwareDesign4,
  SoftwareDesign5,
  SoftwareDesign6,
  SoftwareDesign7,
  SoftwareDesign8,
  SoftwareDesign9,
  SoftwareDesign10,
  SoftwareDesign11
];

export const portfolioItems = [
  ...designs.map((image, index) => ({ id: index + 1, image })),
  ...branding.map((image, index) => ({
    id: designs.length + index + 1,
    image
  })),
  ...gaming.map((image, index) => ({
    id: designs.length + branding.length + index + 1,
    image
  })),
  ...SoftwareDesign.map((image, index) => ({
    id:
      designs.length +
      branding.length +
      gaming.length +
      index + 1,
    image
  }))
];

export const portfolioGallery = {
  gaming: gaming.map((image, index) => ({
    id: index + 1,
    image,
    title: "Gaming Design"
  })),
  branding: branding.map((image, index) => ({
    id: gaming.length + index + 1,
    image,
    title: "Branding Portfolio"
  })),
  design: designs.map((image, index) => ({
    id: gaming.length + branding.length + index + 1,
    image,
    title: "2D/3D Design"
  })),
  software: SoftwareDesign.map((image, index) => ({
    id: gaming.length + branding.length + designs.length + index + 1,
    image,
    title: "Software Design"
  }))
};
