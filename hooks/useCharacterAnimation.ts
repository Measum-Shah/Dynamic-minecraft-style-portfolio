/**
 * Character Animation Hook
 * Manages character state machine: idle, walking left/right, frame updates
 */

import { useEffect, useReducer, useCallback, useRef } from "react";
import { getCharacterSprites } from "@/lib/characterSpriteGenerator";

export type CharacterState = "idle" | "walkingLeft" | "walkingRight";

export interface Character {
  state: CharacterState;
  x: number;
  y: number;
  frameIndex: number;
  isMoving: boolean;
  targetX?: number;
  currentSprite: string;
  spriteScale: number;
}

interface AnimationAction {
  type:
    | "SET_STATE"
    | "UPDATE_FRAME"
    | "WALK_TO"
    | "IDLE"
    | "UPDATE_POSITION"
    | "INIT_SPRITES";
  payload?: any;
}

const FRAME_DURATION = 150; // ms per frame
const WALK_SPEED = 1; // pixels per ms

function characterReducer(state: Character, action: AnimationAction): Character {
  switch (action.type) {
    case "INIT_SPRITES": {
      const sprites = action.payload;
      return { ...state, currentSprite: sprites.idle[0] };
    }

    case "SET_STATE":
      return { ...state, state: action.payload };

    case "UPDATE_FRAME": {
      const sprites = action.payload;
      const newFrameIndex = (state.frameIndex + 1) % 4;

      let sprite = state.currentSprite;
      if (state.state === "idle") {
        sprite = sprites.idle[newFrameIndex];
      } else if (state.state === "walkingLeft") {
        sprite = sprites.walkLeft[newFrameIndex];
      } else if (state.state === "walkingRight") {
        sprite = sprites.walkRight[newFrameIndex];
      }

      return { ...state, frameIndex: newFrameIndex, currentSprite: sprite };
    }

    case "WALK_TO": {
      const targetX = action.payload;
      const direction = targetX > state.x ? "walkingRight" : "walkingLeft";
      return {
        ...state,
        state: direction,
        targetX,
        isMoving: true,
        frameIndex: 0,
      };
    }

    case "UPDATE_POSITION": {
      const { x, isMoving } = action.payload;
      let newState = state;

      if (isMoving && state.targetX !== undefined) {
        const distance = Math.abs(state.targetX - x);
        if (distance < 2) {
          newState = { ...state, x: state.targetX, isMoving: false, state: "idle" };
        } else {
          newState = { ...state, x };
        }
      }

      return newState;
    }

    case "IDLE": {
      return {
        ...state,
        state: "idle",
        isMoving: false,
        frameIndex: 0,
      };
    }

    default:
      return state;
  }
}

interface UseCharacterAnimationOptions {
  initialX?: number;
  initialY?: number;
  spriteScale?: number;
}

export function useCharacterAnimation(
  options: UseCharacterAnimationOptions = {}
) {
  const { initialX = 0, initialY = 0, spriteScale = 2 } = options;

  const spritesRef = useRef<any>(null);

  const initialState: Character = {
    state: "idle",
    x: initialX,
    y: initialY,
    frameIndex: 0,
    isMoving: false,
    currentSprite: "", // Will be set after sprites load
    spriteScale,
  };

  const [character, dispatch] = useReducer(characterReducer, initialState);

  // Initialize sprites on client-side only
  useEffect(() => {
    if (!spritesRef.current) {
      const sprites = getCharacterSprites();
      spritesRef.current = sprites;
      dispatch({ type: "INIT_SPRITES", payload: sprites });
    }
  }, []);

  // Frame update interval
  useEffect(() => {
    if (!spritesRef.current) return;

    const frameInterval = setInterval(() => {
      dispatch({ type: "UPDATE_FRAME", payload: spritesRef.current });
    }, FRAME_DURATION);

    return () => clearInterval(frameInterval);
  }, []);

  // Movement update interval
  useEffect(() => {
    if (!character.isMoving || character.targetX === undefined) return;

    const moveInterval = setInterval(() => {
      const targetX = character.targetX;
      if (targetX === undefined) return;

      const direction = targetX > character.x ? 1 : -1;
      const newX = character.x + direction * WALK_SPEED;

      dispatch({
        type: "UPDATE_POSITION",
        payload: {
          x:
            direction > 0
              ? Math.min(newX, targetX)
              : Math.max(newX, targetX),
          isMoving: true,
        },
      });
    }, 16); // ~60fps

    return () => clearInterval(moveInterval);
  }, [character.isMoving, character.targetX, character.x]);

  const walkTo = useCallback((targetX: number) => {
    dispatch({ type: "WALK_TO", payload: targetX });
  }, []);

  const idle = useCallback(() => {
    dispatch({ type: "IDLE" });
  }, []);

  return { character, walkTo, idle };
}
