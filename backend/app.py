from flask import Flask, jsonify, request
from flask_cors import CORS  
from main import get_email,get_cover_letter

app = Flask(__name__)

CORS(app, origins=['http://localhost:3000', 'http://127.0.0.1:3000'])

@app.route('/generate-mail', methods=['POST'])
def generate_mail():
    data = request.get_json()
    company_name = data.get('companyName')
    company_url = data.get('companyUrl')

    template = data.get('template')
    generated_mail = get_email(company_name, company_url, template)
    return jsonify({"data": generated_mail})


@app.route('/generate-cover-letter', methods=['POST'])
def generate_cover_letter():
    data = request.get_json()
    company_name = data.get('companyName')
    company_url = data.get('companyUrl')
    template = data.get('template')
    generated_cover_letter = get_cover_letter(company_name, company_url, template)
    return jsonify({"data": generated_cover_letter})

if __name__ == '__main__':
    app.run(debug=True)