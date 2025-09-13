# backend/agent_runner.py
import sys
import os

# Add parent directory to Python path
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from main import agent  # now works, since parent dir is on sys.path

if __name__ == "__main__":
    user_prompt = sys.argv[1]
    result = agent.invoke({"user_prompt": user_prompt},
                          {"recursion_limit": 100})
    print(result)
