import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';

const GRID_WIDTH = 10;
const GRID_HEIGHT = 18;
const CELL_SIZE = 0.16;
// 控制 3D 世界在镜头中的可见范围
// 缩小 WORLD_WIDTH，保证最左/最右一列不会被裁掉
const WORLD_WIDTH = 2.2;
const WORLD_HEIGHT = 3.2;
const EDGE_MARGIN = 0.2;

const towerBaseX = 3;
const towerTiltPerBrick = 0.25;
const maxTowerBricks = 14;

const SHAPES = [
  // 单块砖，作为“比萨斜塔砖块”
  [[0, 0]],
];

const PISA_COLORS = ['#f8eddc', '#e4d3b8', '#f3e2c8'];

const getTowerXForIndex = (index) => {
  const clampedIndex = Math.min(index, maxTowerBricks - 1);
  const x = Math.round(towerBaseX + clampedIndex * towerTiltPerBrick);
  return Math.max(0, Math.min(GRID_WIDTH - 1, x));
};

const getBrickColorForIndex = (index) =>
  PISA_COLORS[index % PISA_COLORS.length];

const createEmptyBoard = () =>
  Array.from({ length: GRID_HEIGHT }, () => Array.from({ length: GRID_WIDTH }, () => null));

const TetrisBlocks = () => {
  const [board, setBoard] = useState(() => createEmptyBoard());
  const [active, setActive] = useState(() => ({
    x: getTowerXForIndex(0),
    y: 0,
    shapeIndex: 0,
    color: getBrickColorForIndex(0),
  }));
  const [tickMs] = useState(550);

  const lastTickRef = useRef(0);
  const spawnIndexRef = useRef(0);

  const currentShape = useMemo(() => SHAPES[active.shapeIndex], [active.shapeIndex]);

  const collides = (nx, ny) => {
    return currentShape.some(([sx, sy]) => {
      const x = nx + sx;
      const y = ny + sy;
      if (x < 0 || x >= GRID_WIDTH || y >= GRID_HEIGHT) return true;
      if (y >= 0 && board[y][x]) return true;
      return false;
    });
  };

  const mergeToBoard = () => {
    setBoard(prev => {
      const clone = prev.map(row => row.slice());
      currentShape.forEach(([sx, sy]) => {
        const x = active.x + sx;
        const y = active.y + sy;
        if (y >= 0 && y < GRID_HEIGHT && x >= 0 && x < GRID_WIDTH) {
          clone[y][x] = active.color;
        }
      });

      // clear full rows to形成马赛克动态变化
      const remaining = clone.filter(row => row.some(cell => !cell));
      const cleared = GRID_HEIGHT - remaining.length;
      const newRows = Array.from({ length: cleared }, () =>
        Array.from({ length: GRID_WIDTH }, () => null),
      );
      return [...newRows, ...remaining];
    });
  };

  const hardResetIfStacked = () => {
    // 简单处理：堆到顶部就轻轻清空，保持背景干净
    if (board[2].some(cell => cell)) {
      setBoard(createEmptyBoard());
    }
  };

  // 自动下落节奏
  useEffect(() => {
    let frame;
    const loop = (time) => {
      if (!lastTickRef.current) lastTickRef.current = time;
      const delta = time - lastTickRef.current;
      if (delta > tickMs) {
        lastTickRef.current = time;
        setActive(prev => {
          const { x, y } = prev;
          if (!collides(x, y + 1)) {
            return { ...prev, y: y + 1 };
          }
          // 到底或撞到其他块：融合到棋盘并生成新的 piece
          mergeToBoard();
          hardResetIfStacked();
          const nextIndex = (spawnIndexRef.current + 1) % maxTowerBricks;
          spawnIndexRef.current = nextIndex;
          return {
            x: getTowerXForIndex(nextIndex),
            y: 0,
            shapeIndex: 0,
            color: getBrickColorForIndex(nextIndex),
          };
        });
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [tickMs, collides]);

  // 键盘交互：WASD + 方向键
  useEffect(() => {
    const handleKey = (e) => {
      setActive(prev => {
        let { x, y } = prev;
        if (['a', 'A', 'ArrowLeft'].includes(e.key)) {
          if (!collides(x - 1, y)) x -= 1;
        } else if (['d', 'D', 'ArrowRight'].includes(e.key)) {
          if (!collides(x + 1, y)) x += 1;
        } else if (['s', 'S', 'ArrowDown'].includes(e.key)) {
          if (!collides(x, y + 1)) y += 1;
        } else if (['w', 'W', 'ArrowUp'].includes(e.key)) {
          // 轻微上抬，营造“空中拖拽”感
          if (!collides(x, y - 1)) y -= 1;
        }
        return { ...prev, x, y };
      });
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [collides]);

  const cubes = [];

  // 固定棋盘上的块
  for (let y = 0; y < GRID_HEIGHT; y += 1) {
    for (let x = 0; x < GRID_WIDTH; x += 1) {
      const color = board[y][x];
      if (!color) continue;
      cubes.push({
        key: `b-${x}-${y}`,
        x,
        y,
        color,
      });
    }
  }

  // 当前活动方块
  currentShape.forEach(([sx, sy], index) => {
    const x = active.x + sx;
    const y = active.y + sy;
    cubes.push({
      key: `a-${index}`,
      x,
      y,
      color: active.color,
    });
  });

  return (
    <group>
      {cubes.map(cube => {
        const usableWidth = WORLD_WIDTH - EDGE_MARGIN * 2;
        const usableHeight = WORLD_HEIGHT - EDGE_MARGIN * 2;
        const stepX = usableWidth / (GRID_WIDTH - 1);
        const stepY = usableHeight / (GRID_HEIGHT - 1);

        const px = -WORLD_WIDTH / 2 + EDGE_MARGIN + cube.x * stepX;
        const py = WORLD_HEIGHT / 2 - EDGE_MARGIN - cube.y * stepY;
        return (
          <mesh key={cube.key} position={[px, py, 0]}>
            <boxGeometry args={[CELL_SIZE * 0.9, CELL_SIZE * 0.9, CELL_SIZE * 0.9]} />
            <meshStandardMaterial
              color={cube.color}
              roughness={0.2}
              metalness={0.05}
            />
          </mesh>
        );
      })}
      {/* 草地：加粗、抬高一点并用更亮的绿色 */}
      <mesh position={[0, -WORLD_HEIGHT / 2 + 0.18, -0.08]}>
        <boxGeometry args={[WORLD_WIDTH + 0.6, 0.35, 0.12]} />
        <meshStandardMaterial color="#4ade80" />
      </mesh>
    </group>
  );
};

const ThreeScene = () => {
  return (
    <div className="three-wrapper" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 3], fov: 45 }}
        dpr={[1, 1.5]}
        style={{ width: '100%', height: '100%' }}
      >
        <color attach="background" args={['#080809']} />
        <ambientLight intensity={0.35} />
        <directionalLight position={[3, 4, 5]} intensity={0.6} />
        <TetrisBlocks />
      </Canvas>
    </div>
  );
};

export default ThreeScene;
