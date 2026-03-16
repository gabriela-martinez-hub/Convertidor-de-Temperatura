from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/', methods=['GET'])
def prueba():
    return jsonify({"mensaje": "El servidor está vivo"})

@app.route('/convertidor', methods=['POST'])
def convertirTemperatura():
    datos = request.get_json()

    valor = datos.get('valor')
    origen = datos.get('origen')
    destino = datos.get('destino')

    resultado = 0

    if origen == 'C' and destino == 'F':
        resultado = (valor * 9/5) + 32
    elif origen == 'F' and destino == 'C':
        resultado = (valor - 32) * 5/9
    elif (origen == 'C' and destino == 'C') or (origen == 'F' and destino == 'F'):
        resultado = valor
    else:
        return jsonify({'error': 'Conversion no soportada'}), 400
    
    return jsonify({
        'valor_original': valor,
        'escala_origen': origen,
        'valor_convertido': resultado,
        'escala_destino': destino
        })

if __name__ == '__main__':    
    app.run(debug=True)