import { useEffect, useRef } from "react";
import {
  MeshAttachment,
  SkeletonBounds,
  SpinePlayer,
  Vector3,
} from "@esotericsoftware/spine-player";
import { useLanguage } from "../i18n/useLanguage";

const asset = import.meta.env.BASE_URL + "spine/works/scarab_rig_v4";
const idle = "fx_frame";

function hitScarab(player: SpinePlayer, x: number, y: number) {
  const { canvas, sceneRenderer, skeleton } = player;
  if (!canvas || !sceneRenderer || !skeleton) return false;
  const rect = canvas.getBoundingClientRect();
  const point = sceneRenderer.camera.screenToWorld(
    new Vector3(x - rect.left, y - rect.top),
    rect.width,
    rect.height,
  );
  const bounds = new SkeletonBounds();
  return skeleton.slots.some((slot) => {
    const mesh = slot.appliedPose.attachment;
    if (
      !(mesh instanceof MeshAttachment) ||
      !slot.data.name.startsWith("scarab_") ||
      slot.appliedPose.color.a === 0
    )
      return false;
    const hull = new Float32Array(mesh.hullLength);
    mesh.computeWorldVertices(skeleton, slot, 0, hull.length, hull, 0, 2);
    return bounds.containsPointPolygon(hull, point.x, point.y);
  });
}

export default function ScarabPlayer({ onFailure }: { onFailure: () => void }) {
  const host = useRef<HTMLDivElement>(null);
  const player = useRef<SpinePlayer | null>(null);
  const { language } = useLanguage();

  useEffect(() => {
    if (!host.current) return;
    const instance = new SpinePlayer(host.current, {
      skeleton: asset + ".json",
      atlas: asset + ".atlas",
      animation: idle,
      // Include the spread wings and the highest point of the takeoff.
      viewport: { x: -660, y: -508, width: 1282, height: 1295 },
      alpha: true,
      backgroundColor: "#00000000",
      preserveDrawingBuffer: false,
      showControls: false,
      interactive: false,
      error: onFailure,
    });
    player.current = instance;
    return () => {
      player.current = null;
      instance.dispose();
    };
  }, [onFailure]);

  return (
    <>
      <div className="scarab-player__stage" ref={host} />
      <button
        type="button"
        className="scarab-player__trigger"
        aria-label={
          language === "ru" ? "Оживить скарабея" : "Animate the scarab"
        }
        onClick={(event) => {
          const instance = player.current;
          if (!instance?.animationState) return;
          if (
            event.detail &&
            !hitScarab(instance, event.clientX, event.clientY)
          )
            return;
          instance.setAnimation("spfx_win_fx_win", false);
          instance.addAnimation(idle, true, 0);
        }}
      />
    </>
  );
}
