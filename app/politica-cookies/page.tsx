import type { Metadata } from "next";
import Link from "next/link";

import LegalContent from "@/components/sections/legal/LegalContent/LegalContent";
import { legalData } from "@/lib/legal/legal-data";

/* ========================================
   METADATA
======================================== */

export const metadata: Metadata = {
  title: "Política de cookies | Churrería La Rubí",
  description:
    "Información sobre el uso de cookies, tecnologías similares y gestión de las preferencias de navegación en Churrería La Rubí.",
};

/* ========================================
   COOKIE POLICY PAGE
======================================== */

export default function CookiePolicyPage() {
  const sections = [
    {
      id: "introduccion",
      title: "Introducción",
      content: (
        <>
          <p>
            El sitio web de Churrería La Rubí puede utilizar
            cookies y tecnologías similares para garantizar
            su correcto funcionamiento y ofrecer determinados
            servicios a los usuarios.
          </p>

          <p>
            La presente política tiene como finalidad informar
            sobre el uso de estas tecnologías, de conformidad
            con el artículo 22.2 de la Ley 34/2002, de
            Servicios de la Sociedad de la Información y
            de Comercio Electrónico (LSSI-CE), y la normativa
            aplicable en materia de protección de datos.
          </p>
        </>
      ),
    },
    {
      id: "definicion",
      title: "¿Qué son las cookies?",
      content: (
        <>
          <p>
            Las cookies son pequeños archivos que se almacenan
            en el dispositivo del usuario cuando visita
            un sitio web.
          </p>

          <p>
            Permiten almacenar y recuperar información
            relacionada con la navegación, recordar
            determinadas preferencias y facilitar el
            funcionamiento de los servicios ofrecidos.
          </p>

          <p>
            Existen otras tecnologías, como el almacenamiento
            local del navegador, que pueden desempeñar
            funciones similares a las cookies y a las que
            también resulta aplicable esta política.
          </p>
        </>
      ),
    },
    {
      id: "tipos-de-cookies",
      title: "Tipos de cookies",
      content: (
        <>
          <h3>Según la entidad que las gestione</h3>

          <ul>
            <li>
              <strong>Cookies propias:</strong>{" "}
              son aquellas gestionadas por el titular
              del sitio web.
            </li>

            <li>
              <strong>Cookies de terceros:</strong>{" "}
              son aquellas gestionadas por entidades
              externas que prestan determinados servicios.
            </li>
          </ul>

          <h3>Según su duración</h3>

          <ul>
            <li>
              <strong>Cookies de sesión:</strong>{" "}
              almacenan información durante la navegación
              y normalmente desaparecen al finalizar
              la sesión.
            </li>

            <li>
              <strong>Cookies persistentes:</strong>{" "}
              permanecen almacenadas en el dispositivo
              durante un periodo determinado.
            </li>
          </ul>

          <h3>Según su finalidad</h3>

          <ul>
            <li>
              <strong>Cookies técnicas:</strong>{" "}
              permiten la navegación y el funcionamiento
              de los servicios solicitados por el usuario.
            </li>

            <li>
              <strong>Cookies de preferencias:</strong>{" "}
              permiten recordar determinadas características
              o configuraciones de navegación.
            </li>

            <li>
              <strong>Cookies de análisis:</strong>{" "}
              permiten medir y analizar el comportamiento
              de los usuarios en el sitio web.
            </li>

            <li>
              <strong>Cookies publicitarias:</strong>{" "}
              permiten gestionar espacios publicitarios
              y, en determinados casos, personalizar
              la publicidad mostrada.
            </li>
          </ul>

          <p>
            La descripción de estas categorías no implica
            que todas ellas sean utilizadas por el
            presente sitio web.
          </p>
        </>
      ),
    },
    {
      id: "cookies-utilizadas",
      title: "Cookies utilizadas en este sitio web",
      content: (
        <>
          <p>
            A continuación se detallan las cookies y
            tecnologías de almacenamiento utilizadas
            por el sitio web.
          </p>

          <table>
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Proveedor</th>
                <th>Finalidad</th>
                <th>Tipo</th>
                <th>Duración</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>XXXXXXX</td>
                <td>XXXXXXX</td>
                <td>XXXXXXX</td>
                <td>XXXXXXX</td>
                <td>XXXXXXX</td>
              </tr>
            </tbody>
          </table>

          <p>
            Las cookies estrictamente necesarias para
            prestar un servicio expresamente solicitado
            por el usuario podrán utilizarse sin
            consentimiento previo en los supuestos
            previstos por la normativa aplicable.
          </p>

          <p>
            Las cookies no exentas del requisito de
            consentimiento únicamente podrán activarse
            después de que el usuario haya autorizado
            su utilización.
          </p>
        </>
      ),
    },
    {
      id: "cookies-de-terceros",
      title: "Servicios y cookies de terceros",
      content: (
        <>
          <p>
            El sitio web puede incorporar servicios
            proporcionados por terceros para ofrecer
            determinadas funcionalidades.
          </p>

          <h3>Google Maps</h3>

          <p>
            Churrería La Rubí incorpora servicios de
            localización geográfica para facilitar
            la ubicación de su establecimiento.
          </p>

          <p>
            La carga de mapas interactivos de Google
            puede implicar el tratamiento de datos
            técnicos y de navegación, así como el
            uso de cookies u otras tecnologías de
            almacenamiento.
          </p>

          <p>
            Cuando estos servicios requieran el
            consentimiento del usuario, su contenido
            permanecerá bloqueado hasta que dicho
            consentimiento haya sido otorgado.
          </p>

          <p>
            Puede consultar información adicional sobre
            el tratamiento de datos realizado por Google
            en los siguientes enlaces:
          </p>

          <ul>
            <li>
              <a
                href="https://policies.google.com/privacy?hl=es"
                target="_blank"
                rel="noopener noreferrer"
              >
                Política de privacidad de Google
              </a>
            </li>

            <li>
              <a
                href="https://policies.google.com/technologies/cookies?hl=es"
                target="_blank"
                rel="noopener noreferrer"
              >
                Uso de cookies por parte de Google
              </a>
            </li>
          </ul>

          <h3>Redes sociales</h3>

          <p>
            El sitio web contiene enlaces a plataformas
            externas, como Instagram.
          </p>

          <p>
            Al acceder a estas plataformas, el usuario
            estará sujeto a sus propias políticas de
            privacidad y cookies.
          </p>

          <p>
            La inclusión de un enlace externo no implica,
            por sí misma, la instalación de cookies de
            dicha plataforma en el presente sitio web.
          </p>
        </>
      ),
    },
    {
      id: "consentimiento",
      title: "Gestión del consentimiento",
      content: (
        <>
          <p>
            Cuando el sitio web utilice cookies que
            requieran consentimiento, el usuario podrá
            gestionar sus preferencias mediante el
            sistema de configuración habilitado.
          </p>

          <p>
            El usuario dispondrá de las siguientes
            opciones:
          </p>

          <ul>
            <li>
              <strong>Aceptar todas:</strong>{" "}
              autorizar el uso de todas las categorías
              de cookies disponibles.
            </li>

            <li>
              <strong>Rechazar todas:</strong>{" "}
              impedir la activación de las cookies
              que requieran consentimiento.
            </li>

            <li>
              <strong>Configurar:</strong>{" "}
              seleccionar individualmente las categorías
              de cookies que desea autorizar.
            </li>
          </ul>

          <p>
            Las opciones de aceptación y rechazo estarán
            disponibles de forma clara y accesible.
          </p>

          <p>
            La mera navegación por el sitio web no
            constituye una aceptación válida del uso
            de cookies que requieran consentimiento.
          </p>
        </>
      ),
    },
    {
      id: "retirada-del-consentimiento",
      title: "Modificar o retirar el consentimiento",
      content: (
        <>
          <p>
            El usuario podrá modificar sus preferencias
            o retirar el consentimiento otorgado en
            cualquier momento.
          </p>

          <p>
            Para ello, podrá utilizar la opción de
            configuración de cookies habilitada en
            el sitio web.
          </p>

          <p>
            La retirada del consentimiento no afectará
            a la licitud de los tratamientos realizados
            con anterioridad a dicha retirada.
          </p>

          <p>
            El rechazo de determinadas cookies puede
            limitar el acceso a algunas funcionalidades
            opcionales, como la visualización de
            contenidos externos.
          </p>

          {/* TODO:
              Incorporar el botón de configuración
              cuando implementemos el gestor de cookies.
          */}
        </>
      ),
    },
    {
      id: "configuracion-navegador",
      title: "Configuración de cookies en el navegador",
      content: (
        <>
          <p>
            Además del sistema de configuración del
            sitio web, el usuario puede permitir,
            bloquear o eliminar cookies mediante
            las opciones de su navegador.
          </p>

          <p>
            Puede consultar las instrucciones de los
            principales navegadores en los siguientes
            enlaces:
          </p>

          <ul>
            <li>
              <a
                href="https://support.google.com/chrome/answer/95647?hl=es"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Chrome
              </a>
            </li>

            <li>
              <a
                href="https://support.mozilla.org/es/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Mozilla Firefox
              </a>
            </li>

            <li>
              <a
                href="https://support.microsoft.com/es-es/microsoft-edge"
                target="_blank"
                rel="noopener noreferrer"
              >
                Microsoft Edge
              </a>
            </li>

            <li>
              <a
                href="https://support.apple.com/es-es/safari"
                target="_blank"
                rel="noopener noreferrer"
              >
                Safari
              </a>
            </li>
          </ul>

          <p>
            La desactivación de determinadas cookies
            técnicas puede afectar al funcionamiento
            de algunos sitios web.
          </p>
        </>
      ),
    },
    {
      id: "proteccion-de-datos",
      title: "Protección de datos personales",
      content: (
        <>
          <p>
            Cuando el uso de cookies o tecnologías
            similares implique el tratamiento de datos
            personales, dicho tratamiento estará sujeto
            a la normativa aplicable en materia de
            protección de datos.
          </p>

          <p>
            El responsable del tratamiento es{" "}
            <strong>{legalData.legalName}</strong>,
            titular de Churrería La Rubí.
          </p>

          <p>
            Puede consultar información adicional sobre
            las finalidades del tratamiento, sus bases
            jurídicas, los destinatarios de los datos,
            las transferencias internacionales y el
            ejercicio de sus derechos en nuestra{" "}
            <Link href="/politica-de-privacidad">
              Política de privacidad
            </Link>
            .
          </p>
        </>
      ),
    },
    {
      id: "actualizaciones",
      title: "Actualizaciones de la política de cookies",
      content: (
        <>
          <p>
            Churrería La Rubí podrá actualizar la presente
            política de cookies para adaptarla a cambios
            normativos, técnicos o relacionados con
            los servicios utilizados en el sitio web.
          </p>

          <p>
            La versión actualizada estará disponible
            en esta misma página, junto con la fecha
            de su última revisión.
          </p>

          <p>
            Cuando se incorporen nuevas finalidades
            que requieran consentimiento, se solicitará
            nuevamente la autorización del usuario.
          </p>
        </>
      ),
    },
    {
      id: "contacto",
      title: "Contacto",
      content: (
        <>
          <p>
            Para cualquier consulta relacionada con
            el uso de cookies y otras tecnologías
            similares, puede ponerse en contacto con
            Churrería La Rubí mediante los siguientes
            canales:
          </p>

          <ul>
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

            <li>
              <strong>Formulario:</strong>{" "}
              <Link href="/contacto">
                Página de contacto
              </Link>
            </li>
          </ul>
        </>
      ),
    },
  ];

  return (
    <main>
      <LegalContent
        title="Política de cookies"
        introduction="Te informamos sobre el uso de cookies y tecnologías similares en nuestro sitio web, así como sobre las opciones disponibles para gestionar tus preferencias de navegación."
        lastUpdated={legalData.lastUpdated}
        sections={sections}
      />
    </main>
  );
}