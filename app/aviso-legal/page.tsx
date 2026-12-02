import type { Metadata } from "next";
import Link from "next/link";

import LegalContent from "@/components/sections/legal/LegalContent/LegalContent";
import { legalData } from "@/lib/legal/legal-data";

/* ========================================
   METADATA
======================================== */

export const metadata: Metadata = {
  title: "Aviso legal | Churrería La Rubí",
  description:
    "Información legal, datos identificativos y condiciones de uso del sitio web de Churrería La Rubí.",
};

/* ========================================
   LEGAL NOTICE PAGE
======================================== */

export default function LegalNoticePage() {
  const sections = [
    {
      id: "datos-identificativos",
      title: "Datos identificativos",
      content: (
        <>
          <p>
            En cumplimiento del artículo 10 de la Ley 34/2002,
            de 11 de julio, de Servicios de la Sociedad de la
            Información y de Comercio Electrónico (LSSI-CE),
            se facilita la siguiente información relativa al
            titular del presente sitio web:
          </p>

          <ul>
            <li>
              <strong>Nombre comercial:</strong>{" "}
              {legalData.commercialName}
            </li>

            <li>
              <strong>Titular o razón social:</strong>{" "}
              {legalData.legalName}
            </li>

            <li>
              <strong>NIF:</strong>{" "}
              {legalData.taxId}
            </li>

            <li>
              <strong>Domicilio fiscal:</strong>{" "}
              {legalData.legalAddress}
            </li>

            <li>
              <strong>Dirección del establecimiento:</strong>{" "}
              {legalData.establishmentAddress}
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

            <li>
              <strong>Sitio web:</strong>{" "}
              {legalData.domain}
            </li>

            <li>
              <strong>Datos registrales, si procede:</strong>{" "}
              {legalData.registry}
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "objeto",
      title: "Objeto del sitio web",
      content: (
        <>
          <p>
            El presente sitio web tiene como finalidad
            proporcionar información sobre Churrería La Rubí,
            su historia, sus productos, sus establecimientos
            y sus oportunidades de expansión comercial.
          </p>

          <p>
            Asimismo, permite a los usuarios ponerse en
            contacto con Churrería La Rubí y solicitar
            información sobre la apertura de nuevos Puntos
            Rubí mediante los formularios habilitados.
          </p>

          <p>
            El sitio web tiene carácter informativo y
            de contacto, sin que permita actualmente
            formalizar directamente contratos ni realizar
            compras o pagos en línea.
          </p>

          <p>
            El envío de una solicitud de información no
            implica la formalización de ningún contrato,
            compromiso comercial ni derecho a la concesión
            de una franquicia.
          </p>
        </>
      ),
    },
    {
      id: "condiciones-de-uso",
      title: "Condiciones de acceso y uso",
      content: (
        <>
          <p>
            El acceso y la navegación por este sitio web
            atribuyen la condición de usuario. El usuario
            deberá hacer un uso adecuado de sus contenidos
            y servicios, de conformidad con la legislación
            vigente y las presentes condiciones de uso.
          </p>

          <p>
            El usuario se compromete a:
          </p>

          <ul>
            <li>
              Utilizar el sitio web de forma lícita y
              responsable.
            </li>

            <li>
              No realizar actividades que puedan perjudicar
              el funcionamiento, la seguridad o la
              disponibilidad del sitio web.
            </li>

            <li>
              No introducir virus, programas maliciosos
              u otros elementos que puedan causar daños.
            </li>

            <li>
              Facilitar información veraz y actualizada
              cuando utilice los formularios disponibles.
            </li>

            <li>
              No utilizar los formularios para enviar
              comunicaciones fraudulentas, abusivas o
              publicidad no solicitada.
            </li>

            <li>
              No utilizar mecanismos automatizados para
              realizar envíos masivos o abusivos a través
              de los formularios del sitio web.
            </li>

            <li>
              No intentar acceder sin autorización a
              sistemas, servicios o recursos restringidos
              del sitio web.
            </li>
          </ul>

          <p>
            El titular podrá adoptar medidas técnicas
            proporcionadas para prevenir usos fraudulentos,
            abusivos o contrarios a la legislación vigente,
            incluyendo la limitación de solicitudes.
          </p>
        </>
      ),
    },
    {
      id: "propiedad-intelectual",
      title: "Propiedad intelectual e industrial",
      content: (
        <>
          <p>
            Los contenidos del presente sitio web, incluidos
            los textos, fotografías, ilustraciones, diseños,
            logotipos, elementos gráficos y código fuente,
            están protegidos por la normativa aplicable en
            materia de propiedad intelectual e industrial,
            cuando corresponda.
          </p>

          <p>
            Los derechos sobre dichos contenidos corresponden
            a Churrería La Rubí, a su titular o a los terceros
            que hayan autorizado su utilización.
          </p>

          <p>
            Queda prohibida su reproducción, distribución,
            transformación o comunicación pública sin la
            autorización correspondiente, salvo en los
            supuestos permitidos por la legislación vigente
            o por las licencias aplicables.
          </p>

          <p>
            Las marcas, herramientas, bibliotecas de software
            y demás recursos pertenecientes a terceros
            utilizados en el sitio web estarán sujetos a
            sus respectivos derechos y condiciones de licencia.
          </p>

          <p>
            El acceso al sitio web no implica por sí mismo
            la cesión de derechos de propiedad intelectual
            o industrial al usuario, sin perjuicio de los
            derechos reconocidos por la legislación y las
            licencias aplicables.
          </p>
        </>
      ),
    },
    {
      id: "informacion-comercial",
      title: "Información comercial y oportunidades de negocio",
      content: (
        <>
          <p>
            La información relativa a los productos,
            establecimientos, modelos de negocio y
            oportunidades de apertura de nuevos Puntos Rubí
            tiene carácter informativo.
          </p>

          <p>
            Las condiciones económicas, inversiones,
            requisitos y demás características de una
            posible relación comercial deberán concretarse
            individualmente entre las partes.
          </p>

          <p>
            Las solicitudes recibidas a través del
            formulario de apertura de Puntos Rubí serán
            objeto de valoración por las personas
            responsables de su gestión.
          </p>

          <p>
            La presentación de una solicitud no garantiza
            su aceptación ni supone la adquisición de
            derechos sobre la marca, el modelo de negocio
            o la apertura de un establecimiento.
          </p>

          <p>
            La información publicada en el sitio web no
            sustituye la documentación precontractual
            exigible ni constituye por sí misma una oferta
            contractual vinculante de franquicia.
          </p>

          <p>
            Las referencias a inversiones, resultados
            económicos, rentabilidad u oportunidades
            comerciales que, en su caso, se publiquen
            deberán interpretarse atendiendo a sus
            condiciones, circunstancias y limitaciones,
            sin que constituyan por sí mismas una
            garantía de resultados futuros.
          </p>

          <p>
            La formalización de cualquier relación comercial
            estará sujeta al cumplimiento de los requisitos
            legales aplicables y a la correspondiente
            documentación contractual.
          </p>
        </>
      ),
    },
    {
      id: "responsabilidad",
      title: "Responsabilidad y disponibilidad",
      content: (
        <>
          <p>
            Churrería La Rubí procurará mantener la
            información del sitio web actualizada y
            garantizar su correcto funcionamiento.
          </p>

          <p>
            No obstante, pueden producirse interrupciones
            temporales, errores técnicos o incidencias
            derivadas de labores de mantenimiento o de
            circunstancias ajenas al control del titular.
          </p>

          <p>
            El titular podrá actualizar, modificar o
            retirar contenidos del sitio web cuando
            resulte necesario.
          </p>

          <p>
            Churrería La Rubí adoptará medidas razonables
            para proteger la seguridad del sitio web y
            prevenir accesos no autorizados, actividades
            fraudulentas y usos abusivos.
          </p>

          <p>
            La utilización de servicios tecnológicos
            proporcionados por terceros puede estar
            condicionada por su disponibilidad y
            funcionamiento.
          </p>

          <p>
            Las limitaciones de responsabilidad previstas
            en este aviso se aplicarán únicamente en la
            medida permitida por la legislación vigente,
            sin perjuicio de los derechos reconocidos
            legalmente a los consumidores y usuarios.
          </p>
        </>
      ),
    },
    {
      id: "enlaces-externos",
      title: "Enlaces y servicios de terceros",
      content: (
        <>
          <p>
            El presente sitio web incluye enlaces a
            páginas, plataformas y servicios gestionados
            por terceros, como redes sociales o servicios
            de localización geográfica.
          </p>

          <p>
            Estos enlaces se facilitan para ampliar la
            información disponible o facilitar el acceso
            a determinados servicios.
          </p>

          <p>
            Los sitios web de terceros disponen de sus
            propias condiciones de uso y políticas de
            privacidad, por lo que se recomienda al usuario
            consultarlas antes de utilizar dichos servicios.
          </p>

          <h3>Google Maps</h3>

          <p>
            El sitio web incorpora un mapa interactivo
            de Google Maps para facilitar la localización
            del establecimiento de Churrería La Rubí.
          </p>

          <p>
            Este contenido externo permanece bloqueado
            hasta que el usuario autorice su activación
            mediante el sistema de gestión del
            consentimiento.
          </p>

          <p>
            El usuario podrá consultar la dirección del
            establecimiento o acceder voluntariamente
            a Google Maps mediante un enlace externo
            sin necesidad de habilitar el mapa integrado
            en el sitio web.
          </p>

          <h3>Redes sociales</h3>

          <p>
            El sitio web contiene enlaces a perfiles
            de Churrería La Rubí en redes sociales,
            como Instagram.
          </p>

          <p>
            Al acceder a estas plataformas, el usuario
            estará sujeto a las condiciones de uso y
            políticas de privacidad de los respectivos
            proveedores.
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
            El tratamiento de los datos personales
            facilitados por los usuarios se realizará
            de conformidad con el Reglamento (UE) 2016/679,
            General de Protección de Datos (RGPD), y la
            Ley Orgánica 3/2018, de Protección de Datos
            Personales y garantía de los derechos digitales
            (LOPDGDD).
          </p>

          <p>
            Los formularios disponibles en el sitio web
            incorporan información relativa al tratamiento
            de los datos personales facilitados por
            los usuarios.
          </p>

          <p>
            La autorización para recibir comunicaciones
            comerciales es voluntaria e independiente
            de la gestión de las consultas y solicitudes
            realizadas a través de los formularios.
          </p>

          <p>
            Para obtener información detallada sobre las
            finalidades del tratamiento, su legitimación,
            los plazos de conservación, los destinatarios
            de los datos y los derechos de los usuarios,
            puede consultar nuestra{" "}
            <Link href="/politica-de-privacidad">
              Política de privacidad
            </Link>
            .
          </p>
        </>
      ),
    },
    {
      id: "cookies",
      title: "Uso de cookies y tecnologías similares",
      content: (
        <>
          <p>
            El sitio web utiliza tecnologías de
            almacenamiento local para recordar las
            preferencias de privacidad seleccionadas
            por el usuario.
          </p>

          <p>
            Asimismo, permite la activación de contenido
            externo de Google Maps, previa autorización
            del usuario mediante el sistema de gestión
            del consentimiento.
          </p>

          <p>
            El usuario podrá aceptar, rechazar o configurar
            las categorías disponibles, así como modificar
            o retirar posteriormente su consentimiento
            mediante la opción de configuración de cookies
            disponible en el pie de página del sitio web.
          </p>

          <p>
            La información relativa al uso de cookies y
            tecnologías similares, sus finalidades y
            duración, así como a las opciones disponibles
            para gestionar las preferencias del usuario,
            se encuentra recogida en nuestra{" "}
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
      title: "Modificaciones del aviso legal",
      content: (
        <>
          <p>
            Churrería La Rubí podrá modificar el presente
            aviso legal para adaptarlo a cambios normativos,
            técnicos o relacionados con los servicios
            ofrecidos a través del sitio web.
          </p>

          <p>
            La versión actualizada estará disponible en
            esta misma página, junto con la fecha de su
            última revisión.
          </p>

          <p>
            Las modificaciones se realizarán sin perjuicio
            de los derechos adquiridos por los usuarios
            y de las obligaciones de información que
            resulten legalmente aplicables.
          </p>
        </>
      ),
    },
    {
      id: "legislacion-aplicable",
      title: "Legislación aplicable y jurisdicción",
      content: (
        <>
          <p>
            El presente aviso legal se regirá por la
            legislación española y por la normativa
            europea que resulte aplicable.
          </p>

          <p>
            Para la resolución de cualquier controversia
            derivada del acceso o utilización del sitio
            web, serán competentes los juzgados y
            tribunales determinados por la legislación
            aplicable, respetando en todo caso los
            derechos de los consumidores y usuarios.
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
            Para cualquier consulta relacionada con el
            presente aviso legal o con el funcionamiento
            del sitio web, puede ponerse en contacto con
            Churrería La Rubí a través de los siguientes
            medios:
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
        title="Aviso legal"
        introduction="Información relativa a la titularidad, las condiciones de uso y el funcionamiento del sitio web de Churrería La Rubí."
        lastUpdated={legalData.lastUpdated}
        sections={sections}
      />
    </main>
  );
}