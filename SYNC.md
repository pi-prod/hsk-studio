# Sincronizar el progreso entre dispositivos (Supabase)

La sincronización guarda tu progreso en una base de datos gratuita en la nube. Así, al abrir HSK Studio en otro dispositivo, tienes lo mismo. Entras con tu correo mediante un **enlace** (sin códigos ni contraseña). Hay que hacerla **una sola vez**, y son unos 10 minutos.

> Requisito: la web tiene que estar en internet (por ejemplo, en GitHub Pages). Desde un archivo local (`index.html` con doble clic) no se puede entrar con el correo ni sincronizar.

## 1. Crear el proyecto

1. Entra en [supabase.com](https://supabase.com) y crea una cuenta gratuita (puedes usar tu cuenta de GitHub).
2. **New project**: ponle un nombre (`hsk-studio`) y pulsa **Generate a password** para la base de datos; cópiala y guárdala. En la región, **Europe** sirve (o **Central EU (Frankfurt)** si aparece con «Need a specific region?»). En **Data access** deja marcada solo **Enable Data API**; las otras dos casillas van desmarcadas, porque el SQL ya da los permisos necesarios. Pulsa **Create new project** y espera a que termine de crearse.

## 2. Crear la tabla

1. En el menú izquierdo: **SQL Editor → New query**.
2. Abre el archivo [supabase/schema.sql](supabase/schema.sql), copia todo su contenido, pégalo y pulsa **Run**.
3. Debe aparecer «Success». Esto crea la tabla y las reglas que impiden que alguien vea el progreso de otra persona.

## 3. Configurar el enlace de acceso

Estos ajustes hacen que el enlace del correo abra tu web, no otra dirección.

1. **Authentication → Sign In / Providers → Email**: debe estar activado.
2. **Authentication → URL Configuration**:
   - **Site URL**: la dirección de tu web en GitHub Pages, por ejemplo `https://TU-USUARIO.github.io/hsk-studio/`.
   - **Redirect URLs**: añade `https://TU-USUARIO.github.io/hsk-studio/**`.
   - Pulsa **Save**.
3. **Authentication → Email Templates**: no hace falta cambiar nada. Las plantillas por defecto ya incluyen el enlace de acceso. Si aparece el aviso «Set up custom SMTP to edit templates», es normal: solo significa que no puedes editar el texto sin un servicio de correo propio, y no lo necesitas ahora.

## 4. Copiar la URL y la clave pública

1. **Project Settings → API** (o **Connect**, según cómo se vea el panel).
2. Copia:
   - **Project URL** (algo como `https://abcdefgh.supabase.co`).
   - La clave **anon** / **publishable** (la pública). **No copies nunca** la clave `service_role`.
3. Abre [js/sync-config.js](js/sync-config.js) y pégalas:

   ```js
   window.HSK_SYNC = {
     url: 'https://abcdefgh.supabase.co',
     anonKey: 'tu-clave-publica',
   };
   ```

La clave pública puede estar en el código sin problema: lo que protege los datos son las reglas de la tabla del paso 2.

## 5. Usarla

1. Abre HSK Studio (la dirección de GitHub Pages) → **Ajustes → Usar en varios dispositivos**.
2. Escribe tu correo y pulsa **Enviar enlace de acceso**.
3. Abre el correo **en ese mismo dispositivo** y pulsa el enlace. La web se abre sola con la sesión iniciada. Revisa también la carpeta de spam.
4. En el otro dispositivo, repite los pasos 1 a 3 con el mismo correo.

Después, el dispositivo se queda con la sesión iniciada. No tendrás que volver a entrar, salvo que pulses **Cerrar sesión**.

### Cómo funciona

- Cada cambio se sube a la nube unos segundos después. Al abrir la web o volver a la pestaña, se trae la versión más reciente.
- Si cambias el progreso en dos dispositivos a la vez, gana el cambio más reciente.
- La primera vez que inicias sesión en un dispositivo que ya tiene progreso propio, la web te pregunta cuál quieres conservar. Antes, puedes exportar una copia en Ajustes.
- **Cerrar sesión** no borra nada: el progreso sigue en ese dispositivo.
- **Borrar todo** también borra la copia de la nube.

### Problemas frecuentes

- **No llega el correo:** revisa la carpeta de spam. El correo de prueba de Supabase tiene un límite de envíos por hora; espera unos minutos y vuelve a pedirlo.
- **El enlace dice que ha caducado:** pide uno nuevo en Ajustes. Los enlaces duran un rato y solo sirven una vez.
- **El enlace abre otra página o `localhost`:** revisa la **Site URL** del paso 3.
- **«No hay conexión con el servidor»:** revisa la conexión y que la URL de `sync-config.js` esté bien escrita.
- **La copia de claude.ai no sincroniza:** esa vista bloquea las conexiones a otros sitios. Usa la versión publicada en internet.
