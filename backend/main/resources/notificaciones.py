from flask_restful import Resource
from flask import request
from flask_jwt_extended import jwt_required, get_jwt_identity
from main.models import NotificacionesModel
from main import db
from main.auth.decorators import role_required

class Notificacion(Resource):
    # Devuelve los avisos guardados del usuario que inició sesión
    @jwt_required()
    @role_required(['USER', 'ADMIN', 'EMPLEADO'])
    def get(self, usuario_id):
        if str(usuario_id) != get_jwt_identity():
            return {'mensaje': 'No autorizado'}, 403
        lista = NotificacionesModel.query.filter_by(id_user=usuario_id).order_by(
            NotificacionesModel.id_notificacion.desc())
        return [n.to_json() for n in lista], 200

    @jwt_required()
    @role_required(['ADMIN', 'EMPLEADO'])
    def post(self, usuario_id):
        data = request.get_json()

        if 'mensaje' not in data:
            return "Debes proporcionar un mensaje para la notificación", 400

        nueva_notificacion = NotificacionesModel(
            id_user=usuario_id,
            mensaje=data['mensaje']
        )

        db.session.add(nueva_notificacion)
        db.session.commit()

        return nueva_notificacion.to_json(), 201
