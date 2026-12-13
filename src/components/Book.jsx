import { useEffect, useMemo, useRef, useState } from "react";
import { useCursor, useTexture } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";

import { useAtom } from "jotai";
import { easing } from "maath";
import {
  Bone,
  BoxGeometry,
  CanvasTexture,
  Color,
  Float32BufferAttribute,
  MathUtils,
  MeshStandardMaterial,
  Skeleton,
  SkinnedMesh,
  SRGBColorSpace,
  Uint16BufferAttribute,
  Vector3,
} from "three";
import { degToRad } from "three/src/math/MathUtils.js";

import { languageAtom, pageAtom, pages } from "./UI";
import { siteConfig } from "../data/portfolio";

const easingFactor = 0.5; 
const easingFactorFold = 0.3; 
const insideCurveStrength = 0.18; 
const outsideCurveStrength = 0.05; 
const turningCurveStrength = 0.09; 

const PAGE_WIDTH = 1.28;
const PAGE_HEIGHT = 1.71;
const PAGE_DEPTH = 0.003;
const PAGE_SEGMENTS = 30;
const SEGMENT_WIDTH = PAGE_WIDTH / PAGE_SEGMENTS;

const pageGeometry = new BoxGeometry(
  PAGE_WIDTH,
  PAGE_HEIGHT,
  PAGE_DEPTH,
  PAGE_SEGMENTS,
  2
);

pageGeometry.translate(PAGE_WIDTH / 2, 0, 0);

const position = pageGeometry.attributes.position;
const vertex = new Vector3();
const skinIndexes = [];
const skinWeights = [];

for (let i = 0; i < position.count; i++) {
  // ALL VERTICES
  vertex.fromBufferAttribute(position, i); // get the vertex
  const x = vertex.x; // get the x position of the vertex

  const skinIndex = Math.max(0, Math.floor(x / SEGMENT_WIDTH)); // calculate the skin index
  let skinWeight = (x % SEGMENT_WIDTH) / SEGMENT_WIDTH; // calculate the skin weight

  skinIndexes.push(skinIndex, skinIndex + 1, 0, 0); // set the skin indexes
  skinWeights.push(1 - skinWeight, skinWeight, 0, 0); // set the skin weights
}

pageGeometry.setAttribute(
  "skinIndex",
  new Uint16BufferAttribute(skinIndexes, 4)
);
pageGeometry.setAttribute(
  "skinWeight",
  new Float32BufferAttribute(skinWeights, 4)
);

const whiteColor = new Color("white");
const emissiveColor = new Color("orange");

const pageMaterials = [
  new MeshStandardMaterial({
    color: whiteColor,
  }),
  new MeshStandardMaterial({
    color: "#111",
  }),
  new MeshStandardMaterial({
    color: whiteColor,
  }),
  new MeshStandardMaterial({
    color: whiteColor,
  }),
];

pages.forEach((page) => {
  [page.front, page.back].forEach((surface) => {
    if (surface.type === "image") useTexture.preload(surface.project.image);
  });
});
useTexture.preload("/textures/book-cover-roughness.jpg");

const wrapText = (ctx, text, x, y, maxWidth, lineHeight) => {
  const words = text.split(" ");
  let line = "";
  words.forEach((word) => {
    const test = `${line}${word} `;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line.trim(), x, y);
      line = `${word} `;
      y += lineHeight;
    } else line = test;
  });
  ctx.fillText(line.trim(), x, y);
};

const makeSurfaceTexture = (surface, language) => {
  const canvas = document.createElement("canvas");
  canvas.width = 900;
  canvas.height = 1200;
  const ctx = canvas.getContext("2d");
  const ar = language === "ar";
  ctx.fillStyle = surface.type === "cover" || surface.type === "back" ? "#131019" : "#f4f0e8";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.direction = ar ? "rtl" : "ltr";
  ctx.textAlign = ar ? "right" : "left";
  const x = ar ? 790 : 110;

  if (surface.type === "cover") {
    ctx.fillStyle = "#d9ff65";
    ctx.fillRect(ar ? 710 : 110, 110, 80, 12);
    ctx.fillStyle = "#ffffff";
    ctx.font = "700 86px Arial";
    wrapText(ctx, siteConfig.name[language], x, 390, 680, 104);
    ctx.fillStyle = "#b8b0c2";
    ctx.font = "32px Arial";
    wrapText(ctx, siteConfig.role[language], x, 760, 650, 48);
    ctx.font = "22px Arial";
    ctx.fillStyle = "#d9ff65";
    ctx.fillText(ar ? "معرض الأعمال · ٢٠٢٦" : "PORTFOLIO · 2026", x, 1060);
  } else if (surface.type === "back") {
    ctx.fillStyle = "#d9ff65";
    ctx.font = "700 70px Arial";
    ctx.fillText("CS", x, 300);
    ctx.fillStyle = "#ffffff";
    ctx.font = "42px Arial";
    wrapText(ctx, ar ? "لنصنع شيئًا يستحق التذكّر." : "Let’s make something memorable.", x, 520, 680, 58);
    ctx.fillStyle = "#b8b0c2";
    ctx.font = "26px Arial";
    ctx.fillText("hello@creative-studio.example", x, 940);
  } else if (surface.type === "details") {
    const p = surface.project;
    ctx.fillStyle = "#201a29";
    ctx.font = "700 24px Arial";
    ctx.fillText(p.category[language], x, 125);
    ctx.font = "700 58px Arial";
    wrapText(ctx, p.title[language], x, 260, 680, 68);
    ctx.fillStyle = "#635b69";
    ctx.font = "27px Arial";
    wrapText(ctx, p.description[language], x, 470, 680, 39);
    ctx.fillStyle = "#201a29";
    ctx.font = "700 22px Arial";
    ctx.fillText(ar ? "التحدي" : "CHALLENGE", x, 650);
    ctx.fillStyle = "#635b69";
    ctx.font = "24px Arial";
    wrapText(ctx, p.problem[language], x, 700, 680, 34);
    ctx.fillStyle = "#201a29";
    ctx.font = "700 22px Arial";
    ctx.fillText(ar ? "الحل" : "SOLUTION", x, 835);
    ctx.fillStyle = "#635b69";
    ctx.font = "24px Arial";
    wrapText(ctx, p.solution[language], x, 885, 680, 34);
    ctx.fillStyle = "#201a29";
    ctx.font = "700 19px Arial";
    ctx.fillText(p.technologies, x, 1065);
    ctx.font = "700 20px Arial";
    ctx.fillText(p.label[language], x, 1125);
    ctx.fillStyle = "#b6e842";
    ctx.fillRect(ar ? 710 : 110, 1160, 80, 8);
  }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
};

const Page = ({ number, front, back, page, opened, bookClosed, ...props }) => {
  const [language] = useAtom(languageAtom);
  const [frontImage, backImage, pictureRoughness] = useTexture([
    front.type === "image" ? front.project.image : "/textures/book-cover.jpg",
    back.type === "image" ? back.project.image : "/textures/book-back.jpg",
    "/textures/book-cover-roughness.jpg",
  ]);
  const generatedFront = useMemo(() => front.type === "image" ? null : makeSurfaceTexture(front, language), [front, language]);
  const generatedBack = useMemo(() => back.type === "image" ? null : makeSurfaceTexture(back, language), [back, language]);
  const picture = generatedFront || frontImage;
  const picture2 = generatedBack || backImage;
  picture.colorSpace = picture2.colorSpace = SRGBColorSpace;
  const group = useRef();
  const turnedAt = useRef(0);
  const lastOpened = useRef(opened);

  const skinnedMeshRef = useRef();

  const manualSkinnedMesh = useMemo(() => {
    const bones = [];
    for (let i = 0; i <= PAGE_SEGMENTS; i++) {
      let bone = new Bone();
      bones.push(bone);
      if (i === 0) {
        bone.position.x = 0;
      } else {
        bone.position.x = SEGMENT_WIDTH;
      }
      if (i > 0) {
        bones[i - 1].add(bone);
      }
    }
    const skeleton = new Skeleton(bones);

    const materials = [
      ...pageMaterials,
      new MeshStandardMaterial({
        color: whiteColor,
        map: picture,
        ...(number === 0
          ? {
              roughnessMap: pictureRoughness,
            }
          : {
              roughness: 0.1,
            }),
        emissive: emissiveColor,
        emissiveIntensity: 0,
      }),
      new MeshStandardMaterial({
        color: whiteColor,
        map: picture2,
        ...(number === pages.length - 1
          ? {
              roughnessMap: pictureRoughness,
            }
          : {
              roughness: 0.1,
            }),
        emissive: emissiveColor,
        emissiveIntensity: 0,
      }),
    ];
    const mesh = new SkinnedMesh(pageGeometry, materials);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    mesh.add(skeleton.bones[0]);
    mesh.bind(skeleton);
    return mesh;
  }, [picture, picture2, pictureRoughness, number]);

  // useHelper(skinnedMeshRef, SkeletonHelper, "red");

  useFrame((_, delta) => {
    if (!skinnedMeshRef.current) {
      return;
    }

    const emissiveIntensity = highlighted ? 0.22 : 0;
    skinnedMeshRef.current.material[4].emissiveIntensity =
      skinnedMeshRef.current.material[5].emissiveIntensity = MathUtils.lerp(
        skinnedMeshRef.current.material[4].emissiveIntensity,
        emissiveIntensity,
        0.1
      );

    if (lastOpened.current !== opened) {
      turnedAt.current = +new Date();
      lastOpened.current = opened;
    }
    let turningTime = Math.min(400, new Date() - turnedAt.current) / 400;
    turningTime = Math.sin(turningTime * Math.PI);

    let targetRotation = opened ? -Math.PI / 2 : Math.PI / 2;
    if (!bookClosed) {
      targetRotation += degToRad(number * 0.8);
    }

    const bones = skinnedMeshRef.current.skeleton.bones;
    for (let i = 0; i < bones.length; i++) {
      const target = i === 0 ? group.current : bones[i];

      const insideCurveIntensity = i < 8 ? Math.sin(i * 0.2 + 0.25) : 0;
      const outsideCurveIntensity = i >= 8 ? Math.cos(i * 0.3 + 0.09) : 0;
      const turningIntensity =
        Math.sin(i * Math.PI * (1 / bones.length)) * turningTime;
      let rotationAngle =
        insideCurveStrength * insideCurveIntensity * targetRotation -
        outsideCurveStrength * outsideCurveIntensity * targetRotation +
        turningCurveStrength * turningIntensity * targetRotation;
      let foldRotationAngle = degToRad(Math.sign(targetRotation) * 2);
      if (bookClosed) {
        if (i === 0) {
          rotationAngle = targetRotation;
          foldRotationAngle = 0;
        } else {
          rotationAngle = 0;
          foldRotationAngle = 0;
        }
      }
      easing.dampAngle(
        target.rotation,
        "y",
        rotationAngle,
        easingFactor,
        delta
      );

      const foldIntensity =
        i > 8
          ? Math.sin(i * Math.PI * (1 / bones.length) - 0.5) * turningTime
          : 0;
      easing.dampAngle(
        target.rotation,
        "x",
        foldRotationAngle * foldIntensity,
        easingFactorFold,
        delta
      );
    }
  });

  const [_, setPage] = useAtom(pageAtom);
  const [highlighted, setHighlighted] = useState(false);
  useCursor(highlighted);

  return (
    <group
      {...props}
      ref={group}
      onPointerEnter={(e) => {
        e.stopPropagation();
        setHighlighted(true);
      }}
      onPointerLeave={(e) => {
        e.stopPropagation();
        setHighlighted(false);
      }}
      onClick={(e) => {
        e.stopPropagation();
        setPage(opened ? number : number + 1);
        setHighlighted(false);
      }}
    >
      <primitive
        object={manualSkinnedMesh}
        ref={skinnedMeshRef}
        position-z={-number * PAGE_DEPTH + page * PAGE_DEPTH}
      />
    </group>
  );
};

export const Book = ({ ...props }) => {
  const [page] = useAtom(pageAtom);
  const [delayedPage, setDelayedPage] = useState(page);

  useEffect(() => {
    let timeout;
    const goToPage = () => {
      setDelayedPage((delayedPage) => {
        if (page === delayedPage) {
          return delayedPage;
        } else {
          timeout = setTimeout(
            () => {
              goToPage();
            },
            Math.abs(page - delayedPage) > 2 ? 50 : 150
          );
          if (page > delayedPage) {
            return delayedPage + 1;
          }
          if (page < delayedPage) {
            return delayedPage - 1;
          }
        }
      });
    };
    goToPage();
    return () => {
      clearTimeout(timeout);
    };
  }, [page]);

  return (
    <group {...props} rotation-y={-Math.PI / 2}>
      {[...pages].map((pageData, index) => (
        <Page
          key={index}
          page={delayedPage}
          number={index}
          opened={delayedPage > index}
          bookClosed={delayedPage === 0 || delayedPage === pages.length}
          {...pageData}
        />
      ))}
    </group>
  );
};
