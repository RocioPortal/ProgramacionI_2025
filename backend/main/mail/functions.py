from .. import mailsender
from flask import current_app, render_template
from flask_mail import Message

def sendMail(to, subject, template, **kwargs):
    # Un mail por persona: nadie ve las direcciones de los demás
    with mailsender.connect() as conexion:
        for correo in to:
            msg = Message(subject, sender=current_app.config['FLASKY_MAIL_SENDER'], recipients=[correo])
            msg.body = render_template(template + '.txt', **kwargs)
            msg.html = render_template(template + '.html', **kwargs)
            try:
                conexion.send(msg)
            except Exception as e:
                print(f"No se pudo enviar a {correo}: {e}")
    return True