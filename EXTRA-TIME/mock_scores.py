from flask import Flask, jsonify

app = Flask(__name__)


@app.route('/api/scores')
def scores():
    # Simple mock response; expand as needed for edge cases
    return jsonify({
        'home': 'African Stars',
        'away': 'Black Africa',
        'score': '2-1',
        'status': '75'
    })


@app.route('/api/scores/error')
def scores_error():
    # Simulate an error response
    return jsonify({'error': 'service unavailable'}), 503


if __name__ == '__main__':
    app.run(port=5001)
