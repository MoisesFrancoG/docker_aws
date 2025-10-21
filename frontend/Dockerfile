# Usa una imagen base de Node (para ejecutar el servidor de desarrollo)
FROM node:18

WORKDIR /app

# Copia los archivos de definición de paquetes
COPY package*.json ./

# Instala las dependencias
RUN npm install

# Copia el resto del código fuente
COPY . .

# Expone el puerto 3000 (Create React App por defecto)
EXPOSE 3000

# Comando para iniciar el servidor de desarrollo
# (Esto cumple el requisito de "no usar nginx")
CMD ["npm", "start"]