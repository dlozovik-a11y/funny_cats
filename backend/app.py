import requests
from flask import Flask, jsonify


app = Flask(__name__)

@app.route("/cat_get")
def get_cat():
    try:
        resp = requests.get('https://api.thecatapi.com/v1/images/search')
        resp.raise_for_status()
        cat_json = resp.json()

        if cat_json:
            return jsonify({'url': cat_json[0].get('url', '')})
        else:
            return jsonify({'url': ''}), 404
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=3001)