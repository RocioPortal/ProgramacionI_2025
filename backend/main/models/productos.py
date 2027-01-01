from .. import db

class Producto(db.Model):
    __tablename__ = 'productos'

    id_prod = db.Column(db.Integer, primary_key=True)
    nombre = db.Column(db.String(100), nullable=False)
    descripcion = db.Column(db.String(200))
    precio = db.Column(db.Float, nullable=False)
    disponible = db.Column(db.Boolean, default=True) 
    descuento = db.Column(db.Float, default=0.0) 
    categoria = db.Column(db.String(30), default='caserito')
    
    valoraciones = db.relationship('Valoracion', back_populates='producto', cascade="all, delete", single_parent=True) 
    ordenes = db.relationship('Orden',back_populates='producto',cascade='all, delete-orphan',lazy='select')

    def stats(self):
        notas = [v.calificacion for v in self.valoraciones]
        comentarios = [v.comentario for v in self.valoraciones
                       if v.comentario and v.comentario != '(Sin comentario)']
        return {
            'promedio': round(sum(notas) / len(notas), 1) if notas else 0,
            'cantidad_valoraciones': len(notas),
            'vendidos': sum(o.cantidad for o in self.ordenes
                            if o.pedido and o.pedido.estado != 'cancelado'),
            'comentario': comentarios[-1] if comentarios else ''
        }
    
    def to_json(self):
        return {
            'id_prod': self.id_prod,
            'nombre': self.nombre,
            'descripcion': self.descripcion,
            'precio': self.precio,
            'disponible': self.disponible,
            'descuento': self.descuento,
            'categoria': self.categoria
        }

    @staticmethod
    def from_json(producto_json):
        return Producto(
            id_prod=producto_json.get('id_prod'),
            nombre=producto_json.get('nombre'),
            descripcion=producto_json.get('descripcion'),
            precio=producto_json.get('precio'),
            disponible=producto_json.get('disponible', True),
            descuento=producto_json.get('descuento', 0.0),
            categoria=producto_json.get('categoria') or 'caserito',
        )