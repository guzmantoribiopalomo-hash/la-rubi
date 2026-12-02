import type { Metadata } from "next";
import Link from "next/link";

import LegalContent from "@/components/sections/legal/LegalContent/LegalContent";
import { legalData } from "@/lib/legal/legal-data";

import CookieSettingsButton from "@/components/cookies/cookie-settings-button/CookieSettingsButton";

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
            El sitio web de Churrería La Rubí utiliza
            tecnologías de almacenamiento local para
            gestionar las preferencias de privacidad
            de los usuarios y, previa autorización,
            permite la carga de contenidos externos
            proporcionados por Google Maps.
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
            local del navegador (localStorage), que pueden
            desempeñar funciones similares a las cookies
            y a las que también resulta aplicable esta
            política.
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
            El sitio web dispone actualmente de dos
            categorías de tecnologías de almacenamiento
            y contenido externo.
          </p>

          <h3>Cookies y tecnologías necesarias</h3>

          <p>
            Permiten recordar las preferencias de privacidad
            seleccionadas por el usuario mediante el
            sistema de gestión del consentimiento.
          </p>

          <p>
            Estas tecnologías son necesarias para respetar
            las decisiones del usuario y no requieren
            consentimiento previo para dicha finalidad.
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
                <td>la-rubi-cookie-consent</td>
                <td>Churrería La Rubí</td>
                <td>
                  Almacenar y recordar las preferencias
                  de consentimiento del usuario.
                </td>
                <td>Técnica / localStorage</td>
                <td>365 días de validez</td>
              </tr>
            </tbody>
          </table>

          <p>
            Este registro contiene las preferencias
            seleccionadas, la versión del sistema de
            consentimiento y la fecha en la que se
            registró la elección.
          </p>

          <p>
            Las preferencias tienen una validez máxima
            de 365 días desde su registro. Transcurrido
            dicho periodo, el sistema solicitará nuevamente
            al usuario que configure sus preferencias
            cuando vuelva a comprobar su validez.
          </p>

          <p>
            El almacenamiento local del navegador no
            dispone de una fecha de caducidad automática.
            Su eliminación o renovación se gestiona
            mediante el sistema de consentimiento del
            sitio web o mediante las opciones del navegador.
          </p>

          <h3>Contenido externo</h3>

          <p>
            Esta categoría permite la carga del mapa
            interactivo de Google Maps disponible en
            la página de nuestro establecimiento.
          </p>

          <p>
            El contenido externo permanece desactivado
            por defecto y únicamente se carga cuando
            el usuario autoriza expresamente esta
            categoría.
          </p>

          <table>
            <thead>
              <tr>
                <th>Servicio</th>
                <th>Proveedor</th>
                <th>Finalidad</th>
                <th>Tipo</th>
                <th>Duración</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Google Maps</td>
                <td>Google</td>
                <td>
                  Mostrar un mapa interactivo con la
                  ubicación de nuestro establecimiento.
                </td>
                <td>Contenido externo / terceros</td>
                <td>
                  Variable según las tecnologías
                  utilizadas por el proveedor.
                </td>
              </tr>
            </tbody>
          </table>

          <p>
            Google Maps puede utilizar cookies y otras
            tecnologías de almacenamiento propias del
            proveedor. Puede consultar información
            sobre su funcionamiento y duración en la{" "}
            <a
              href="https://policies.google.com/technologies/cookies?hl=es"
              target="_blank"
              rel="noopener noreferrer"
            >
              información sobre cookies de Google
            </a>
            .
          </p>

          <h3>Cookies analíticas y publicitarias</h3>

          <p>
            Actualmente, Churrería La Rubí no tiene
            habilitadas categorías propias de cookies
            analíticas ni publicitarias en su sistema
            de consentimiento.
          </p>

          <p>
            En caso de incorporar servicios de análisis
            o publicidad que requieran consentimiento,
            se actualizará esta política y se solicitará
            la autorización correspondiente antes de
            su activación.
          </p>
        </>
      ),
    },
    {
      id: "cookies-de-terceros",
      title: "Servicios y cookies de terceros",
      content: (
        <>
          <h3>Google Maps</h3>

          <p>
            Churrería La Rubí incorpora un mapa interactivo
            de Google Maps en la página de nuestro local
            para facilitar la ubicación del establecimiento.
          </p>

          <p>
            La carga de este servicio puede implicar
            el tratamiento de datos técnicos y de
            navegación, como la dirección IP, información
            del navegador y del dispositivo, así como
            el uso de cookies u otras tecnologías de
            almacenamiento.
          </p>

          <p>
            El mapa interactivo permanece bloqueado
            mientras el usuario no haya autorizado
            la categoría de contenido externo mediante
            el sistema de gestión del consentimiento.
          </p>

          <p>
            Si el usuario rechaza esta categoría,
            el sitio web mostrará un contenido alternativo
            que permite acceder a la configuración
            de cookies o abrir directamente Google Maps
            mediante un enlace externo.
          </p>

          <p>
            La autorización del contenido externo no
            es necesaria para consultar la dirección,
            el horario, los datos de contacto ni el
            resto de los contenidos del sitio web.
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

          <h3>Enlaces externos y redes sociales</h3>

          <p>
            El sitio web contiene enlaces a plataformas
            externas, como Instagram y Google Maps.
          </p>

          <p>
            Estos enlaces permiten al usuario acceder
            voluntariamente a los servicios de dichas
            plataformas.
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
            El sitio web dispone de un sistema de gestión
            del consentimiento que permite al usuario
            seleccionar sus preferencias de privacidad
            antes de activar contenidos externos que
            requieran autorización.
          </p>

          <p>
            En su primera visita, o cuando las preferencias
            almacenadas hayan perdido su validez, el
            usuario podrá seleccionar una de las
            siguientes opciones:
          </p>

          <ul>
            <li>
              <strong>Aceptar todas:</strong>{" "}
              autorizar todas las categorías disponibles,
              incluyendo la carga de contenido externo.
            </li>

            <li>
              <strong>Rechazar todas:</strong>{" "}
              impedir la activación de las categorías
              que requieran consentimiento, manteniendo
              únicamente las tecnologías necesarias.
            </li>

            <li>
              <strong>Configurar:</strong>{" "}
              seleccionar individualmente las categorías
              disponibles que desea autorizar.
            </li>
          </ul>

          <p>
            Las tecnologías necesarias permanecen
            habilitadas exclusivamente para las
            finalidades técnicas correspondientes.
          </p>

          <p>
            Las preferencias del usuario se almacenan
            localmente en su navegador y tienen una
            validez máxima de 365 días.
          </p>

          <p>
            La mera navegación por el sitio web no
            constituye una aceptación válida del uso
            de cookies o tecnologías que requieran
            consentimiento.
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
            configuración de cookies disponible en
            el pie de página del sitio web o mediante
            el siguiente botón.
          </p>

          <CookieSettingsButton variant="button" />

          <p>
            Cuando el usuario retire su autorización
            para el contenido externo, el sitio web
            dejará de mostrar el mapa interactivo
            de Google Maps y bloqueará su carga
            posterior mientras no vuelva a autorizarlo.
          </p>

          <p>
            La retirada del consentimiento no implica
            necesariamente la eliminación de las cookies
            o tecnologías de almacenamiento que un
            proveedor externo haya instalado previamente.
          </p>

          <p>
            El usuario podrá eliminar dichas cookies
            y datos almacenados mediante las opciones
            de configuración de su navegador.
          </p>

          <p>
            La retirada del consentimiento no afectará
            a la licitud de los tratamientos realizados
            con anterioridad a dicha retirada.
          </p>

          <p>
            El rechazo del contenido externo no impide
            la navegación por el sitio web ni el acceso
            a sus contenidos y formularios de contacto.
          </p>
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
            bloquear o eliminar cookies y otros datos
            almacenados mediante las opciones de
            su navegador.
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
            Si el usuario elimina el almacenamiento
            local asociado al sitio web, las preferencias
            de consentimiento guardadas podrán perderse
            y será necesario configurarlas nuevamente.
          </p>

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
            La gestión de las preferencias de privacidad
            tiene como finalidad respetar las decisiones
            del usuario en relación con el uso de cookies
            y tecnologías similares.
          </p>

          <p>
            La activación de contenidos externos que
            requieran consentimiento se realizará sobre
            la base de la autorización otorgada por
            el usuario.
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