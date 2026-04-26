import json
import os
from pathlib import Path

# Leer evals.json
with open("/Users/juancarlos/App Revicion AETA/SAFI_Skill_3_Entrevista/evals/evals.json", "r") as f:
    evals_data = json.load(f)

# Crear directorio para cada eval
workspace = Path("/Users/juancarlos/App Revicion AETA/SAFI_Skill_3_Entrevista-workspace/iteration-1")

for eval_item in evals_data["evals"]:
    eval_id = eval_item["id"]
    eval_name = eval_item["eval_name"]

    # Crear directorio
    eval_dir = workspace / f"eval-{eval_id}"
    eval_dir.mkdir(exist_ok=True)

    # Crear eval_metadata.json
    metadata = {
        "eval_id": eval_id,
        "eval_name": eval_name,
        "prompt": eval_item["prompt"],
        "expected_output": eval_item["expected_output"],
        "assertions": []
    }

    with open(eval_dir / "eval_metadata.json", "w") as f:
        json.dump(metadata, f, indent=2, ensure_ascii=False)

    print(f"✓ Created metadata for eval-{eval_id}: {eval_name}")

print("\nAll metadata files created!")
