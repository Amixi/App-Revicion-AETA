#!/usr/bin/env python3
"""
Script para ejecutar una evaluación individual contra el skill SAFI_Skill_3_Entrevista
Uso: python run_single_eval.py <eval_id>
"""

import json
import sys
import os
from pathlib import Path
from datetime import datetime
import subprocess
import time

def run_eval(eval_id):
    """Ejecuta una evaluación individual"""

    # Rutas
    evals_file = "/Users/juancarlos/App Revicion AETA/SAFI_Skill_3_Entrevista/evals/evals.json"
    workspace = Path("/Users/juancarlos/App Revicion AETA/SAFI_Skill_3_Entrevista-workspace/iteration-1")
    eval_dir = workspace / f"eval-{eval_id}"
    skill_dir = "/Users/juancarlos/App Revicion AETA/SAFI_Skill_3_Entrevista"

    # Leer evaluación
    with open(evals_file, "r") as f:
        evals_data = json.load(f)

    eval_item = None
    for item in evals_data["evals"]:
        if item["id"] == eval_id:
            eval_item = item
            break

    if not eval_item:
        print(f"Error: Evaluación {eval_id} no encontrada")
        return False

    print(f"\n{'='*70}")
    print(f"EJECUTANDO EVALUACIÓN {eval_id}: {eval_item['eval_name']}")
    print(f"{'='*70}")

    # Crear directorios de salida
    with_skill_dir = eval_dir / "with_skill" / "outputs"
    without_skill_dir = eval_dir / "without_skill" / "outputs"
    with_skill_dir.mkdir(parents=True, exist_ok=True)
    without_skill_dir.mkdir(parents=True, exist_ok=True)

    # Guardar prompt
    prompt_file = eval_dir / "prompt.txt"
    with open(prompt_file, "w") as f:
        f.write(eval_item["prompt"])

    print(f"Prompt: {prompt_file}")
    print(f"Salida esperada: {eval_item['expected_output'][:100]}...")

    # Crear archivo de configuración para ejecución
    run_config = {
        "eval_id": eval_id,
        "eval_name": eval_item["eval_name"],
        "prompt": eval_item["prompt"],
        "expected_output": eval_item["expected_output"],
        "skill_dir": skill_dir,
        "output_dirs": {
            "with_skill": str(with_skill_dir),
            "without_skill": str(without_skill_dir)
        },
        "timestamp": datetime.now().isoformat()
    }

    config_file = eval_dir / "run_config.json"
    with open(config_file, "w") as f:
        json.dump(run_config, f, indent=2, ensure_ascii=False)

    print(f"Configuración guardada: {config_file}")
    print(f"Directorios de salida creados.")

    return True

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Uso: python run_single_eval.py <eval_id>")
        sys.exit(1)

    eval_id = int(sys.argv[1])
    success = run_eval(eval_id)
    sys.exit(0 if success else 1)
