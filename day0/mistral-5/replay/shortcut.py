"""Generate an unseen maze and check a one-wall shortcut by exhaustive search."""
import argparse
import json
import random
from collections import deque


def make(seed, size):
    if not 3 <= size <= 20:
        raise ValueError("Taille de 3 à 20.")
    rng = random.Random(seed)
    edge = 2 * size + 1
    grid = [["#"] * edge for _ in range(edge)]
    stack = [(1, 1)]
    grid[1][1] = "S"
    while stack:
        r, c = stack[-1]
        free = [(x, y) for x, y in ((r-2, c), (r+2, c), (r, c-2), (r, c+2))
                if 0 < x < edge-1 and 0 < y < edge-1 and grid[x][y] == "#"]
        if not free:
            stack.pop()
            continue
        x, y = rng.choice(free)
        grid[(x+r)//2][(y+c)//2] = grid[x][y] = "."
        stack.append((x, y))
    grid[-2][-2] = "E"
    return ["".join(row) for row in grid]


def prompt(grid):
    return ("Open exactly one interior # to minimize the number of moves from S to E. "
            "Move one cell up, down, left or right. Dots are open. "
            "Return only [row,column] as JSON, zero-based from the top left including the border.\n"
            + "\n".join(grid))


def shortest(grid, opening=None):
    todo = deque([(1, 1)])
    prev = {(1, 1): None}
    while todo:
        r, c = todo.popleft()
        if grid[r][c] == "E":
            path = [(r, c)]
            while prev[path[-1]] is not None:
                path.append(prev[path[-1]])
            return path[::-1]
        for x, y in ((r-1, c), (r+1, c), (r, c-1), (r, c+1)):
            if (x, y) not in prev and ((x, y) == opening or grid[x][y] != "#"):
                prev[x, y] = (r, c)
                todo.append((x, y))
    raise ValueError("Labyrinthe sans issue.")


def walls(grid):
    return [(r, c) for r in range(1, len(grid)-1) for c in range(1, len(grid)-1)
            if grid[r][c] == "#"]


def grade(grid, raw):
    options = walls(grid)
    before = len(shortest(grid)) - 1
    distances = [len(shortest(grid, point)) - 1 for point in options]
    best = min(distances)
    report = {"before": before, "minimum": best, "walls_tested": len(options),
              "n_optimal": distances.count(best), "ceiling": before == best}
    try:
        answer = json.loads(raw)
    except (ValueError, RecursionError):
        answer = None
    if not (isinstance(answer, list) and len(answer) == 2 and
            all(type(n) is int for n in answer) and tuple(answer) in options):
        return dict(report, valid=False, optimal=False, reason="Invalid JSON pair or not an interior wall")
    path = shortest(grid, tuple(answer))
    after = len(path) - 1
    view = [list(row) for row in grid]
    for r, c in path[1:-1]:
        view[r][c] = "*"
    view[answer[0]][answer[1]] = "+"
    return dict(report, valid=True, optimal=after == best, after=after, saved=before-after,
                answer=answer, route=["".join(row) for row in view])


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--seed", required=True, type=int)
    parser.add_argument("--size", type=int, default=8, choices=range(3, 21))
    parser.add_argument("--answer", help="Raw reply, such as [1,2]. Omit to print only the prompt.")
    args = parser.parse_args()
    maze = make(args.seed, args.size)
    if args.answer is None:
        print(prompt(maze))
    else:
        print(json.dumps(grade(maze, args.answer), indent=2))
