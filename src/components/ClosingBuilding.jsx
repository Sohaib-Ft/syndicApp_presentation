import { BRAND_NAME } from '../config';
import './ClosingBuilding.css';

const FLOORS = [5, 4, 3, 2, 1];
const WINDOWS = [0, 1, 2, 3];

// Balconies placed on selected floors/bays for realistic residential silhouette
const BALCONY_MAP = {
  5: [1, 2],
  3: [0, 3],
  2: [1, 2],
};

/**
 * Automated 5-story residential building finale for Section 10.
 * Steps:
 *  - 'appear'      (0.0 - 0.8s): Building rises from below, all windows lit, double doors open
 *  - 'floors-off'  (0.8 - 3.3s): Floors turn off 5 -> 1 (0.5s per floor + slight window stagger)
 *  - 'lobby-dim'   (3.3 - 3.8s): Ground floor lobby light dims
 *  - 'doors-close' (3.8 - 5.0s): Double-leaf entrance doors close in 3D, floor beam shrinks
 *  - 'slam'        (5.0 - 5.3s): Doors slam with subtle building shake
 *  - 'message'     (5.3 - 6.0s): "Thank you!" + brand message appear beneath building
 *  - 'closed'      (6.0s+):      Final resting state
 */
export function ClosingBuilding({ step }) {
  const isVisible = step !== 'idle';

  const turningOffFloors =
    step === 'floors-off' ||
    step === 'lobby-dim' ||
    step === 'doors-close' ||
    step === 'slam' ||
    step === 'message' ||
    step === 'closed';

  const isLobbyDim =
    step === 'lobby-dim' ||
    step === 'doors-close' ||
    step === 'slam' ||
    step === 'message' ||
    step === 'closed';

  const isDoorsClosing = step === 'doors-close';
  const isDoorsClosed =
    step === 'slam' || step === 'message' || step === 'closed';

  const showMessage = step === 'message' || step === 'closed';

  const leafClass = isDoorsClosing
    ? 'cb-leaf--closing'
    : isDoorsClosed
      ? 'cb-leaf--closed'
      : '';

  return (
    <div
      className={`cb-stage ${isVisible ? 'cb-stage--visible' : ''}`}
      aria-live="polite"
    >
      <div className={`cb-building ${step === 'slam' ? 'cb-building--slam' : ''}`}>
        {/* Flat Roof */}
        <div className="cb-roof" aria-hidden="true" />

        {/* 5 Residential Floors + Ground Lobby */}
        <div className="cb-facade">
          {FLOORS.map((floorNum, floorIdx) => {
            const balconies = BALCONY_MAP[floorNum] || [];
            return (
              <div key={floorNum} className="cb-floor" aria-hidden="true">
                {WINDOWS.map((winIdx) => {
                  // 0.5s per floor from 5th (floorIdx=0) down to 1st (floorIdx=4),
                  // plus slight 75ms stagger across the 4 windows
                  const delayMs = turningOffFloors
                    ? floorIdx * 500 + winIdx * 75
                    : 0;
                  const hasBalcony = balconies.includes(winIdx);

                  return (
                    <div key={winIdx} className="cb-window-wrap">
                      <div
                        className={`cb-window ${
                          turningOffFloors ? 'cb-window--off' : ''
                        }`}
                      >
                        <div
                          className="cb-window-halo"
                          style={{ transitionDelay: `${delayMs}ms` }}
                        />
                        <div
                          className="cb-window-lit"
                          style={{ transitionDelay: `${delayMs}ms` }}
                        />
                        <div className="cb-window-mullion" />
                      </div>
                      {hasBalcony && <div className="cb-balcony" />}
                    </div>
                  );
                })}
              </div>
            );
          })}

          {/* Ground Floor (Rez-de-chaussée) with Sign + Double-Leaf Entrance */}
          <div className="cb-ground">
            <div className="cb-sign">{BRAND_NAME}</div>

            <div className="cb-entrance" aria-hidden="true">
              <div className="cb-lobby">
                <div
                  className={`cb-lobby-light ${
                    isLobbyDim ? 'cb-lobby-light--dim' : ''
                  }`}
                />
                <div className={`cb-leaf cb-leaf--left ${leafClass}`}>
                  <div className="cb-leaf-glass" />
                  <div className="cb-leaf-handle" />
                </div>
                <div className={`cb-leaf cb-leaf--right ${leafClass}`}>
                  <div className="cb-leaf-glass" />
                  <div className="cb-leaf-handle" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Entrance Step & Ground Light Beam */}
        <div className="cb-ground-base" aria-hidden="true">
          <div className="cb-step" />
          <div
            className={`cb-beam ${
              isDoorsClosing || isDoorsClosed
                ? 'cb-beam--closed'
                : isLobbyDim
                  ? 'cb-beam--dim'
                  : ''
            }`}
          />
        </div>
      </div>

      {/* Final Closing Message Beneath Building */}
      <div className={`cb-message ${showMessage ? 'cb-message--visible' : ''}`}>
        <p className="cb-message-title">Thank you!</p>
        <p className="cb-message-sub">
          {BRAND_NAME} — Your building is in good hands.
        </p>
      </div>
    </div>
  );
}
