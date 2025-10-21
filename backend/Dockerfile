# Usa una imagen base de Node (no alpine, según requisito)
FROM node:18

# Establece el directorio de trabajo
WORKDIR /app

# Copia los archivos de definición de paquetes
COPY package*.json ./

# Instala las dependencias
RUN npm install

# Copia el resto del código fuente de la app
COPY ./src .

# Expone el puerto que usará la API
EXPOSE 5000

# Comando para iniciar la aplicación
CMD ["node", "index.js"]