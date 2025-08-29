#!/bin/bash

# Get the directory of the script
BASE_DIR=$(dirname "$0")
BACKEND_DIR="$BASE_DIR/backend"
FRONTEND_DIR="$BASE_DIR/frontend" 

# Function to clean up background processes on exit
cleanup() {
    echo "Stopping servers..."
    # Kill the backend server
    if [ ! -z "$BACKEND_PID" ]; then
        kill $BACKEND_PID
    fi
    # Kill the frontend server (npm start often spawns child processes)
    if [ ! -z "$FRONTEND_PID" ]; then
        pkill -P $FRONTEND_PID # Kills child processes of the frontend
        kill $FRONTEND_PID
    fi
    echo "Servers stopped."
    exit
}

trap cleanup SIGINT

# Start the backend
echo "Starting backend server..."
cd "$BACKEND_DIR"
python app.py &
BACKEND_PID=$!
cd "../"
echo "Backend server started with PID $BACKEND_PID"
sleep 2 # Give backend a moment to start

# Start the frontend
echo "Starting frontend server..."
# Adjust the command below if you use something other than npm start
if [ -d "$FRONTEND_DIR" ]; then
    cd "$FRONTEND_DIR"
    npm run dev &
    FRONTEND_PID=$!
    cd "$BASE_DIR"
    echo "Frontend server started with PID $FRONTEND_PID"
else
    echo "Frontend directory '$FRONTEND_DIR' not found. Skipping frontend start."
fi

echo "Both servers are starting."
echo "Press Ctrl+C to stop both servers."

wait $BACKEND_PID
wait $FRONTEND_PID