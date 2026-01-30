from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from typing import Dict, Set

app = FastAPI()

# Allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"Ping": "Pong"}

@app.post("/pipelines/parse")
def parse_pipeline(data: Dict):
    nodes = data.get("nodes", [])
    edges = data.get("edges", [])

    num_nodes = len(nodes)
    num_edges = len(edges)

    # Build graph
    graph = {node["id"]: [] for node in nodes}
    for edge in edges:
        graph[edge["source"]].append(edge["target"])

    visited: Set[str] = set()
    stack: Set[str] = set()

    def dfs(node_id: str) -> bool:
        if node_id in stack:
            return False  # cycle detected
        if node_id in visited:
            return True

        visited.add(node_id)
        stack.add(node_id)

        for neighbor in graph[node_id]:
            if not dfs(neighbor):
                return False

        stack.remove(node_id)
        return True

    is_dag = True
    for node_id in graph:
        if node_id not in visited:
            if not dfs(node_id):
                is_dag = False
                break

    return {
        "num_nodes": num_nodes,
        "num_edges": num_edges,
        "is_dag": is_dag
    }
