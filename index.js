function getKnightMoves([x, y]) {
  const moves = [
    [x + 2, y + 1],
    [x + 2, y - 1],
    [x - 2, y + 1],
    [x - 2, y - 1],
    [x + 1, y + 2],
    [x + 1, y - 2],
    [x - 1, y + 2],
    [x - 1, y - 2],
  ];
  return moves.filter(([nx, ny]) => nx >= 0 && nx < 8 && ny >= 0 && ny < 8);
}

function knightMoves(start, end) {
  const queue = [start];

  const visited = new Set([start.toString()]);

  const parents = {};
  parents[start.toString()] = null;

  while (queue.length > 0) {
    const current = queue.shift();

    if (current[0] === end[0] && current[1] === end[1]) {
      return buildPath(parents, end);
    }

    const moves = getKnightMoves(current);

    for (const move of moves) {
      const key = move.toString();

      if (!visited.has(key)) {
        visited.add(key);
        parents[key] = current;
        queue.push(move);
      }
    }
  }
}

function buildPath(parents, end) {
  const path = [];
  let current = end.toString();

  while (current !== null) {
    const [x, y] = current.split(",").map(Number);
    path.push([x, y]);

    current = parents[current];
    if (current) current = current.toString();
  }
  return path.reverse();
}

function printResult(path) {
  console.log(`You made it in ${path.length - 1} moves! Here's your path:`);
  console.log(path);
}

const path = knightMoves([0, 0], [3, 3]);
printResult(path);
