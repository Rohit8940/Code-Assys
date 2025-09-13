import argparse
import sys
import traceback
import io
from agent.graph import agent

# argparse → Used for parsing command-line arguments.

# sys → Interacts with the system (stdin, stdout, exit codes).

# traceback → Prints detailed error stack trace if something fails.

# io → Helps wrap stdout/stderr to support UTF-8 encoding.

# from agent.graph import agent → Imports your agent object 
# (probably some kind of AI agent defined in agent/graph.py).

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
sys.stderr = io.TextIOWrapper(sys.stderr.buffer, encoding='utf-8')

def main():
    parser = argparse.ArgumentParser(description="Run engineering project planner")
    parser.add_argument("--recursion-limit", "-r", type=int, default=100,
                        help="Recursion limit for processing (default: 100)")

    args = parser.parse_args()

    try:
        user_prompt = input("Enter your project prompt: ")
        result = agent.invoke(
            {"user_prompt": user_prompt},
            {"recursion_limit": args.recursion_limit}
        )
        print("Final State:", result)
    except KeyboardInterrupt:
        print("\nOperation cancelled by user.")
        sys.exit(0)
    except Exception as e:
        traceback.print_exc()
        print(f"Error: {e}", file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()