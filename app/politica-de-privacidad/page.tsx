import type { Metadata } from "next";
import Link from "next/link";

import LegalContent from "@/components/sections/legal/LegalContent/LegalContent";
import { legalData } from "@/lib/legal/legal-data";

/* ========================================
   METADATA
======================================== */

export const metadata: Metadata = {
  title: "Política de privacidad | Churrería La Rubí",
  description:
    "Información sobre el tratamiento de datos personales, privacidad y derechos de los usuarios de Churrería La Rubí.",
};

/* ========================================
   PRIVACY POLICY PAGE
======================================== */

export default function PrivacyPolicyPage() {
  const sections = [
    {
      id: "responsable",
      title: "Responsable del tratamiento",
      content: (
        <>
          <p>
            De conformidad con el Reglamento (UE) 2016/679,
            General de Protección de Datos (RGPD), y la
            Ley Orgánica 3/2018, de Protección de Datos
            Personales y garantía de los derechos digitales
            (LOPDGDD), se informa al usuario de que el
            responsable del tratamiento de sus datos
            personales es:
          </p>

          <ul>
            <li>
              <strong>Nombre comercial:</strong>{" "}
              {legalData.commercialName}
            </li>

            <li>
              <strong>Responsable:</strong>{" "}
              {legalData.legalName}
            </li>

            <li>
              <strong>NIF:</strong>{" "}
              {legalData.taxId}
            </li>

            <li>
              <strong>Domicilio:</strong>{" "}
              {legalData.legalAddress}
            </li>

            <li>
              <strong>Correo electrónico:</strong>{" "}
              {legalData.email}
            </li>

            <li>
              <strong>Teléfono:</strong>{" "}
              <a href={`tel:+34${legalData.phone}`}>
                {legalData.phone}
              </a>
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "datos-personales",
      title: "Datos personales que recopilamos",
      content: (
        <>
          <p>
            Churrería La Rubí podrá tratar los datos
            personales facilitados directamente por los
            usuarios mediante los formularios disponibles
            en el sitio web.
          </p>

          <h3>Formulario de contacto</h3>

          <ul>
            <li>Nombre y apellidos.</li>
            <li>Correo electrónico.</li>
            <li>Teléfono, cuando se facilite.</li>
            <li>Información incluida en la consulta.</li>

            <li>
              Preferencias sobre comunicaciones comerciales.
            </li>
          </ul>

          <h3>Formulario de apertura de Puntos Rubí</h3>

          <ul>
            <li>Nombre y apellidos.</li>
            <li>Teléfono.</li>
            <li>Correo electrónico.</li>
            <li>Comunidad autónoma.</li>
            <li>Disponibilidad de fondos propios.</li>
            <li>Experiencia previa en restauración.</li>
            <li>Experiencia previa en franquicias.</li>

            <li>
              Preferencias sobre comunicaciones comerciales.
            </li>
          </ul>

          <h3>Datos técnicos y de navegación</h3>

          <p>
            Durante el acceso al sitio web podrán tratarse
            determinados datos técnicos necesarios para su
            funcionamiento y seguridad, como la dirección IP,
            información del navegador y registros de acceso.
          </p>

          <p>
            Estos datos podrán utilizarse para prevenir
            solicitudes automatizadas, envíos de spam y
            otros usos abusivos de los formularios.
          </p>

          <h3>Preferencias de privacidad</h3>

          <p>
            El sitio web almacena localmente en el navegador
            las preferencias de consentimiento del usuario,
            la fecha de su elección y la versión del sistema
            de gestión del consentimiento.
          </p>

          <h3>Contenido externo de Google Maps</h3>

          <p>
            Cuando el usuario autorice la carga del mapa
            interactivo de Google Maps, el proveedor podrá
            recibir información técnica, como la dirección IP,
            datos del navegador y del dispositivo, así como
            utilizar cookies y otras tecnologías similares.
          </p>

          <p>
            No se solicita deliberadamente información
            perteneciente a categorías especiales de datos
            personales. Se recomienda al usuario no incluir
            este tipo de información en los formularios.
          </p>
        </>
      ),
    },
    {
      id: "finalidades",
      title: "Finalidades del tratamiento",
      content: (
        <>
          <p>
            Los datos personales podrán tratarse para las
            siguientes finalidades:
          </p>

          <ul>
            <li>
              Atender consultas, solicitudes de información
              y comunicaciones recibidas a través del
              formulario de contacto.
            </li>

            <li>
              Gestionar las solicitudes relacionadas con
              la apertura de nuevos Puntos Rubí.
            </li>

            <li>
              Evaluar la información facilitada por los
              interesados en el modelo de negocio.
            </li>

            <li>
              Mantener comunicaciones relacionadas con
              las solicitudes realizadas.
            </li>

            <li>
              Enviar comunicaciones comerciales sobre
              productos, servicios y novedades cuando
              el usuario haya prestado su consentimiento.
            </li>

            <li>
              Garantizar la seguridad del sitio web y
              prevenir actividades fraudulentas, abusivas
              o envíos automatizados.
            </li>

            <li>
              Gestionar y respetar las preferencias de
              privacidad y consentimiento seleccionadas
              por el usuario.
            </li>

            <li>
              Facilitar la localización del establecimiento
              mediante la visualización del mapa interactivo
              de Google Maps, previa autorización del usuario.
            </li>

            <li>
              Cumplir las obligaciones legales aplicables
              al responsable del tratamiento.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "legitimacion",
      title: "Base jurídica del tratamiento",
      content: (
        <>
          <p>
            La base jurídica del tratamiento dependerá
            de la finalidad para la que se utilicen
            los datos personales.
          </p>

          <table>
            <thead>
              <tr>
                <th>Finalidad</th>
                <th>Base jurídica</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Gestión de consultas generales.</td>

                <td>
                  Interés legítimo en atender las
                  comunicaciones recibidas
                  (artículo 6.1.f del RGPD).
                </td>
              </tr>

              <tr>
                <td>Consultas de carácter precontractual.</td>

                <td>
                  Aplicación de medidas precontractuales
                  a petición del interesado
                  (artículo 6.1.b del RGPD).
                </td>
              </tr>

              <tr>
                <td>
                  Solicitudes de apertura de Puntos Rubí.
                </td>

                <td>
                  Aplicación de medidas precontractuales
                  a petición del interesado, cuando
                  proceda (artículo 6.1.b del RGPD).
                </td>
              </tr>

              <tr>
                <td>Comunicaciones comerciales.</td>

                <td>
                  Consentimiento del interesado
                  (artículo 6.1.a del RGPD).
                </td>
              </tr>

              <tr>
                <td>
                  Seguridad y prevención de abusos.
                </td>

                <td>
                  Interés legítimo del responsable en
                  proteger el sitio web y sus servicios
                  (artículo 6.1.f del RGPD).
                </td>
              </tr>

              <tr>
                <td>
                  Gestión de las preferencias de
                  consentimiento.
                </td>

                <td>
                  Cumplimiento de las obligaciones legales
                  relacionadas con la gestión del
                  consentimiento, cuando implique el
                  tratamiento de datos personales
                  (artículo 6.1.c del RGPD).
                </td>
              </tr>

              <tr>
                <td>
                  Visualización del mapa interactivo
                  de Google Maps.
                </td>

                <td>
                  Consentimiento del interesado
                  (artículo 6.1.a del RGPD).
                </td>
              </tr>

              <tr>
                <td>
                  Cumplimiento de obligaciones legales.
                </td>

                <td>
                  Cumplimiento de una obligación legal
                  (artículo 6.1.c del RGPD).
                </td>
              </tr>
            </tbody>
          </table>

          <p>
            Cuando el tratamiento se base en el
            consentimiento, el usuario podrá retirarlo
            en cualquier momento, sin que ello afecte
            a la licitud del tratamiento realizado
            con anterioridad.
          </p>
        </>
      ),
    },
    {
      id: "conservacion",
      title: "Plazo de conservación de los datos",
      content: (
        <>
          <p>
            Los datos personales se conservarán durante
            el tiempo necesario para cumplir la finalidad
            para la que fueron recopilados.
          </p>

          <ul>
            <li>
              <strong>Consultas de contacto:</strong>{" "}
              durante el tiempo necesario para atender y
              gestionar la consulta y, posteriormente,
              durante un plazo máximo de 12 meses desde
              su resolución.
            </li>

            <li>
              <strong>
                Solicitudes de apertura de Puntos Rubí:
              </strong>{" "}
              durante el proceso de evaluación y gestión
              de la solicitud y, posteriormente, durante
              un plazo máximo de 24 meses desde la última
              comunicación con el interesado.
            </li>

            <li>
              <strong>
                Comunicaciones comerciales:
              </strong>{" "}
              mientras se mantenga la finalidad del
              tratamiento y el usuario no retire su
              consentimiento o solicite la supresión
              de sus datos.
            </li>

            <li>
              <strong>
                Datos técnicos y de seguridad:
              </strong>{" "}
              durante el plazo necesario para garantizar
              la seguridad del servicio, establecido
              en XXXXXXX.
            </li>

            <li>
              <strong>
                Preferencias de consentimiento:
              </strong>{" "}
              tendrán una validez máxima de 365 días
              desde su registro, sin perjuicio de que
              el usuario pueda modificarlas o eliminarlas
              previamente.
            </li>

            <li>
              <strong>
                Datos tratados por Google Maps:
              </strong>{" "}
              estarán sujetos a los plazos de conservación
              establecidos por el proveedor para los
              tratamientos que este realice.
            </li>
          </ul>

          <p>
            El almacenamiento local del navegador no
            dispone de una fecha de caducidad automática.
            La validez de las preferencias de consentimiento
            se comprueba mediante el sistema de gestión
            habilitado en el sitio web.
          </p>

          <p>
            Una vez finalizados los plazos correspondientes,
            los datos serán suprimidos o, cuando proceda,
            permanecerán bloqueados durante los plazos
            legalmente exigibles para atender posibles
            responsabilidades.
          </p>
        </>
      ),
    },
    {
      id: "destinatarios",
      title: "Destinatarios y proveedores de servicios",
      content: (
        <>
          <p>
            Para garantizar el funcionamiento del sitio
            web y gestionar las solicitudes recibidas,
            Churrería La Rubí utiliza determinados
            proveedores tecnológicos.
          </p>

          <table>
            <thead>
              <tr>
                <th>Proveedor</th>
                <th>Finalidad</th>
                <th>Información de privacidad</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Vercel</td>

                <td>
                  Alojamiento y funcionamiento del
                  sitio web.
                </td>

                <td>
                  <a
                    href="https://vercel.com/legal/privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Política de privacidad
                  </a>
                </td>
              </tr>

              <tr>
                <td>Resend</td>

                <td>
                  Envío de correos electrónicos
                  procedentes de los formularios.
                </td>

                <td>
                  <a
                    href="https://resend.com/legal/privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Política de privacidad
                  </a>
                </td>
              </tr>

              <tr>
                <td>Upstash</td>

                <td>
                  Seguridad, limitación de solicitudes
                  y prevención de spam.
                </td>

                <td>
                  <a
                    href="https://upstash.com/trust/privacy.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Política de privacidad
                  </a>
                </td>
              </tr>

              <tr>
                <td>Google Maps</td>

                <td>
                  Visualización del mapa interactivo
                  con la ubicación del establecimiento,
                  únicamente cuando el usuario autorice
                  el contenido externo.
                </td>

                <td>
                  <a
                    href="https://policies.google.com/privacy?hl=es"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Política de privacidad
                  </a>
                </td>
              </tr>
            </tbody>
          </table>

          <p>
            Google Maps permanece desactivado por defecto.
            Su contenido únicamente se carga cuando el
            usuario autoriza la categoría de contenido
            externo mediante el sistema de gestión del
            consentimiento.
          </p>

          <p>
            El usuario podrá retirar esta autorización
            en cualquier momento mediante la opción de
            configuración de cookies disponible en el
            pie de página del sitio web.
          </p>

          <p>
            Los proveedores que actúen como encargados
            del tratamiento deberán tratar los datos
            conforme a las instrucciones del responsable
            y a las obligaciones establecidas en la
            normativa aplicable.
          </p>

          <p>
            Asimismo, los datos podrán comunicarse a
            las autoridades públicas cuando exista
            una obligación legal.
          </p>

          <p>
            El sitio web también contiene enlaces a
            plataformas externas, como Instagram y
            Google Maps.
          </p>

          <p>
            Al acceder voluntariamente a dichas
            plataformas mediante estos enlaces, el
            tratamiento de los datos estará sujeto
            a sus propias políticas de privacidad.
          </p>
        </>
      ),
    },
    {
      id: "transferencias-internacionales",
      title: "Transferencias internacionales de datos",
      content: (
        <>
          <p>
            Algunos proveedores tecnológicos utilizados
            por el sitio web pueden prestar sus servicios
            desde países situados fuera del Espacio
            Económico Europeo.
          </p>

          <p>
            Cuando se produzcan transferencias
            internacionales de datos personales,
            estas deberán realizarse conforme a los
            mecanismos y garantías previstos en el
            capítulo V del RGPD.
          </p>

          <p>
            Las transferencias internacionales y
            garantías aplicables a los proveedores
            utilizados son las siguientes:
          </p>

          <p>XXXXXXX</p>
        </>
      ),
    },
    {
      id: "comunicaciones-comerciales",
      title: "Comunicaciones comerciales",
      content: (
        <>
          <p>
            Churrería La Rubí podrá enviar información
            sobre sus productos, servicios, novedades
            y oportunidades de negocio a aquellos
            usuarios que hayan autorizado expresamente
            la recepción de comunicaciones comerciales.
          </p>

          <p>
            La aceptación de estas comunicaciones es
            voluntaria y no constituye un requisito
            para enviar una consulta o solicitar
            información sobre la apertura de un
            Punto Rubí.
          </p>

          <p>
            El consentimiento para recibir comunicaciones
            comerciales es independiente de la gestión
            de las consultas y solicitudes realizadas
            mediante los formularios del sitio web.
          </p>

          <p>
            El usuario podrá retirar su consentimiento
            en cualquier momento mediante los mecanismos
            de baja incluidos en las comunicaciones
            comerciales o solicitándolo a través de
            la siguiente dirección de correo electrónico:
          </p>

          <p>
            <strong>{legalData.email}</strong>
          </p>

          <p>
            La retirada del consentimiento para recibir
            comunicaciones comerciales no afectará a la
            gestión de las consultas o solicitudes
            realizadas por el usuario.
          </p>
        </>
      ),
    },
    {
      id: "derechos",
      title: "Derechos de los usuarios",
      content: (
        <>
          <p>
            El usuario podrá ejercer los derechos
            reconocidos por la normativa de protección
            de datos personales:
          </p>

          <ul>
            <li>
              <strong>Acceso:</strong>{" "}
              conocer qué datos personales están
              siendo tratados.
            </li>

            <li>
              <strong>Rectificación:</strong>{" "}
              solicitar la corrección de datos
              inexactos o incompletos.
            </li>

            <li>
              <strong>Supresión:</strong>{" "}
              solicitar la eliminación de sus datos
              cuando concurran las circunstancias
              previstas legalmente.
            </li>

            <li>
              <strong>Oposición:</strong>{" "}
              oponerse al tratamiento de sus datos
              en los supuestos legalmente establecidos.
            </li>

            <li>
              <strong>Limitación del tratamiento:</strong>{" "}
              solicitar la restricción del tratamiento
              en determinadas circunstancias.
            </li>

            <li>
              <strong>Portabilidad:</strong>{" "}
              recibir los datos facilitados en un
              formato estructurado y transmitirlos
              a otro responsable, cuando proceda.
            </li>

            <li>
              <strong>Retirada del consentimiento:</strong>{" "}
              retirar las autorizaciones concedidas
              en cualquier momento.
            </li>
          </ul>

          <p>
            Para ejercer estos derechos, el usuario
            podrá dirigir su solicitud a:
          </p>

          <ul>
            <li>
              <strong>Correo electrónico:</strong>{" "}
              {legalData.email}
            </li>

            <li>
              <strong>Dirección postal:</strong>{" "}
              {legalData.legalAddress}
            </li>
          </ul>

          <p>
            Cuando existan dudas razonables sobre la
            identidad del solicitante, podrá requerirse
            información adicional necesaria para
            verificarla.
          </p>

          <p>
            El usuario también tiene derecho a presentar
            una reclamación ante la Agencia Española
            de Protección de Datos (AEPD):
          </p>

          <p>
            <a
              href="https://www.aepd.es"
              target="_blank"
              rel="noopener noreferrer"
            >
              www.aepd.es
            </a>
          </p>
        </>
      ),
    },
    {
      id: "seguridad",
      title: "Seguridad de los datos personales",
      content: (
        <>
          <p>
            Churrería La Rubí adoptará las medidas
            técnicas y organizativas apropiadas para
            proteger los datos personales frente a
            accesos no autorizados, pérdida, alteración
            o divulgación indebida.
          </p>

          <p>
            Entre las medidas previstas para el sitio
            web se encuentran:
          </p>

          <ul>
            <li>
              Uso de conexiones cifradas mediante HTTPS.
            </li>

            <li>
              Validación de los datos enviados a través
              de los formularios.
            </li>

            <li>
              Mecanismos de prevención de spam y
              solicitudes automatizadas.
            </li>

            <li>
              Limitación de solicitudes para prevenir
              usos abusivos.
            </li>

            <li>
              Control de acceso a los servicios y
              sistemas que gestionan los datos.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "datos-obligatorios",
      title: "Carácter obligatorio de los datos",
      content: (
        <>
          <p>
            Los campos identificados como obligatorios
            en los formularios son necesarios para
            gestionar adecuadamente la solicitud
            realizada por el usuario.
          </p>

          <p>
            La falta de estos datos podrá impedir
            el envío del formulario o la correcta
            atención de la solicitud.
          </p>

          <p>
            El usuario deberá facilitar información
            veraz, exacta y actualizada.
          </p>

          <p>
            La autorización para recibir comunicaciones
            comerciales es opcional y no condiciona
            el envío de los formularios.
          </p>

          <p>
            Asimismo, la autorización para la carga
            de contenido externo de Google Maps es
            voluntaria y no condiciona el acceso a
            los formularios ni al resto de contenidos
            del sitio web.
          </p>
        </>
      ),
    },
    {
      id: "decisiones-automatizadas",
      title: "Decisiones automatizadas",
      content: (
        <>
          <p>
            Las solicitudes de apertura de Puntos Rubí
            serán evaluadas por las personas responsables
            de su gestión.
          </p>

          <p>
            No se prevé la adopción de decisiones
            exclusivamente automatizadas que produzcan
            efectos jurídicos sobre el usuario o le
            afecten significativamente de modo similar.
          </p>
        </>
      ),
    },
    {
      id: "menores",
      title: "Privacidad de menores de edad",
      content: (
        <>
          <p>
            Los formularios relacionados con oportunidades
            de negocio y apertura de Puntos Rubí están
            dirigidos a personas mayores de edad.
          </p>

          <p>
            Cuando el tratamiento de datos de menores
            se base en el consentimiento, deberán
            respetarse los requisitos de edad y
            autorización establecidos en la normativa
            aplicable.
          </p>
        </>
      ),
    },
    {
      id: "cookies",
      title: "Cookies y tecnologías similares",
      content: (
        <>
          <p>
            El sitio web utiliza tecnologías de
            almacenamiento local para recordar las
            preferencias de privacidad del usuario.
          </p>

          <p>
            Asimismo, incorpora contenido externo de
            Google Maps para facilitar la localización
            de nuestro establecimiento.
          </p>

          <p>
            Este contenido permanece bloqueado hasta
            que el usuario autorice expresamente su
            activación mediante el sistema de gestión
            del consentimiento.
          </p>

          <p>
            El usuario podrá aceptar, rechazar o
            configurar las categorías disponibles,
            así como modificar o retirar posteriormente
            su consentimiento.
          </p>

          <p>
            Para modificar estas preferencias, el
            usuario podrá utilizar la opción de
            configuración de cookies disponible en
            el pie de página del sitio web.
          </p>

          <p>
            El rechazo del contenido externo no impide
            la navegación por el sitio web ni el acceso
            a los formularios de contacto.
          </p>

          <p>
            Para obtener información detallada sobre
            las cookies utilizadas, sus finalidades,
            duración y opciones de configuración,
            puede consultar nuestra{" "}
            <Link href="/politica-de-cookies">
              Política de cookies
            </Link>
            .
          </p>
        </>
      ),
    },
    {
      id: "modificaciones",
      title: "Modificaciones de la política de privacidad",
      content: (
        <>
          <p>
            Churrería La Rubí podrá actualizar la presente
            política de privacidad para adaptarla a
            cambios normativos, técnicos o relacionados
            con los servicios ofrecidos.
          </p>

          <p>
            La versión actualizada estará disponible
            en esta misma página, junto con la fecha
            de su última revisión.
          </p>

          <p>
            Cuando los cambios afecten sustancialmente
            al tratamiento de los datos personales,
            se informará a los usuarios y, cuando
            resulte necesario, se solicitará nuevamente
            su consentimiento.
          </p>
        </>
      ),
    },
  ];

  return (
    <main>
      <LegalContent
        title="Política de privacidad"
        introduction="En Churrería La Rubí respetamos tu privacidad y nos comprometemos a proteger tus datos personales. A continuación, te informamos sobre cómo tratamos la información que nos facilitas."
        lastUpdated={legalData.lastUpdated}
        sections={sections}
      />
    </main>
  );
}