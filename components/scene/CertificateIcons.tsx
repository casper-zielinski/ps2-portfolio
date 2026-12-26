"use client";

import { useMemo } from "react";
import { certificates, type Certificate } from "@/content/certificates";
import { SaveIcon } from "./SaveIcon";
import { Slab } from "./shapes";
import { faceTexture } from "./textures";

const PIXELS = 660;

function CertificateCard({ certificate }: { certificate: Certificate }) {
  const { image, card } = certificate;
  const map = useMemo(() => {
    const [width, height] = card.size;
    return faceTexture(image, {
      width: Math.round(width * PIXELS),
      height: Math.round(height * PIXELS),
      background: card.face,
      padding: card.padding,
      cover: !card.padding,
    });
  }, [image, card]);
  return <Slab size={[...card.size, 0.09]} front={map} color={card.edge} />;
}

export function CertificateIcons() {
  return certificates.map((certificate, index) => (
    <SaveIcon key={certificate.key} id={certificate.key} index={index}>
      <CertificateCard certificate={certificate} />
    </SaveIcon>
  ));
}
