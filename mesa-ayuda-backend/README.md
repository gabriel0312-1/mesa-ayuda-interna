# Mesa de Ayuda - Backend

Aplicación backend para el sistema de Mesa de Ayuda desarrollada con Spring Boot 4.0.2 y SQL Server.

## Requisitos Previos

- **Java 17** o superior
- **Maven 3.6** o superior
- **SQL Server** instalado y ejecutándose
- **Git**

## Configuración Inicial

### 1. Clonar el Repositorio

```bash
git clone <url-del-repositorio>
cd mesa-ayuda-backend
```

### 2. Configurar la Base de Datos

El proyecto contiene un archivo de ejemplo `application.properties.example` que muestra la estructura de configuración necesaria.

#### Opción A: Usar Variables de Entorno (Recomendado)

```bash
# En Windows PowerShell
$env:DB_URL="jdbc:sqlserver://SERVIDOR;instanceName=INSTANCIA;databaseName=mesa_ayuda_db;encrypt=true;trustServerCertificate=true;"
$env:DB_USERNAME="tu_usuario"
$env:DB_PASSWORD="tu_contraseña"
```

#### Opción B: Crear archivo application.properties local

1. Copia el archivo de ejemplo:
   ```bash
   copy src\main\resources\application.properties.example src\main\resources\application.properties
   ```

2. Abre el archivo creado y reemplaza los valores:
   ```properties
   spring.datasource.url=jdbc:sqlserver://TU_SERVIDOR;instanceName=TU_INSTANCIA;databaseName=mesa_ayuda_db;encrypt=true;trustServerCertificate=true;
   spring.datasource.username=TU_USUARIO
   spring.datasource.password=TU_CONTRASEÑA
   ```

### 3. Valores a Configurar

| Variable | Descripción | Ejemplo |
|----------|-------------|---------|
| `SERVIDOR` | Nombre o IP del servidor SQL | `LAPTOP-R07GMQ6D` o `localhost` |
| `INSTANCIA` | Instancia de SQL Server | `SQLEXPRESS` |
| `NOMBRE_BD` | Nombre de la base de datos | `mesa_ayuda_db` |
| `USUARIO_BD` | Usuario de SQL Server | `admin` |
| `CONTRASEÑA_BD` | Contraseña de SQL Server | `MiContraseña123!` |

## Construcción y Ejecución

### Compilar el Proyecto

```bash
mvn clean compile
```

### Ejecutar Pruebas

```bash
mvn test
```

### Ejecutar la Aplicación

```bash
mvn spring-boot:run
```

O compilar y empaquetar:

```bash
mvn clean package
java -jar target/mesa-ayuda-0.0.1-SNAPSHOT.jar
```

## Estructura del Proyecto

```
src/
├── main/
│   ├── java/com/empresa/mesaayuda/
│   │   ├── config/       # Configuración de la aplicación
│   │   ├── controller/   # Controladores REST
│   │   ├── dto/          # Data Transfer Objects
│   │   ├── entity/       # Entidades JPA
│   │   ├── repository/   # Interfaces Repository
│   │   └── service/      # Lógica de negocio
│   └── resources/
│       └── application.properties  # Configuración (NO SUBIR A GIT)
└── test/
    └── java/...          # Tests unitarios
```

## Seguridad

**IMPORTANTE:** El archivo `application.properties` NO DEBE subirse a Git porque contiene credenciales sensibles.

- Este archivo está en `.gitignore`
- Usa `application.properties.example` como referencia
- Cada desarrollador debe crear su propio `application.properties` local

## Tecnologías

- **Spring Boot 4.0.2**
- **Spring Data JPA**
- **Hibernate**
- **SQL Server**
- **Lombok**
- **Maven**

## Base de Datos

Hibernate maneja automáticamente la creación y actualización de tablas con la configuración:
```properties
spring.jpa.hibernate.ddl-auto=update
```

## Soporte

Para reportar issues o contribuir, por favor crear un pull request o abrir un issue en el repositorio.
