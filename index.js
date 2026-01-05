import express from 'express';
import fs, { read } from 'fs';
import bodyParser from 'body-parser';

const app = express(); //creamos el objeto de la aplicacion servidor
app.use(bodyParser.json());

//Funciones
const readData = () => {
    try {
        const data = fs.readFileSync("./db.json");
        return JSON.parse(data); //devolvemos nuestros datos
    } catch (error) {
        console.log(error);
    }
}; //leemos los datos de nuestro archivo .json

const writeData = (data) => {
    try {
        fs.writeFileSync("./db.json", JSON.stringify(data));
    } catch (error) {
        console.log(error);
    }
};

//Endpoints
app.get("/", (req, res) => {
    res.send("PROBANDO API");
})

app.get("/libros", (req, res) => {
    const data = readData();
    res.json(data.books);
}); //mostramos los datos q tenemos en nuestro archivo .json en la web

app.get("/libros/:id", (req, res) => {
    const data = readData(); //creamos una constante q lee los valores de "readData()"
    const id = parseInt(req.params.id); //creamos una constante para extraer el "id"
    const libro = data.books.find((books) => books.id === id); //mostramos el libro
    res.json(libro);
});

app.post("/libros", (req,res) => {
    const data = readData();
    const body = req.body;
    const nuevoLibro = {
        id: data.books.length + 1,
        ...body, //aca todo lo q venga de "body" se va a agregar a ese nuevo libro
    };
    data.books.push(nuevoLibro); //agregamos los libros
    writeData(data); //pasamos los datos
    res.json(nuevoLibro);
});

app.put("/libros/:id", (req,res) => {
    const data = readData();
    const body = req.body;
    const id = parseInt(req.params.id);
    const libroIndex = data.books.findIndex((books) => books.id === id )
    data.books[libroIndex] = { 
        ...data.books[libroIndex],
        ...body,
    }; //mostramos todos los datos del libro
    writeData(data);
    res.json({message: "El libro fue actualizado correctamente"});
});

app.delete("/libros/:id", (req,res) => {
    const data = readData();
    const id = parseInt(req.params.id);
    const libroIndex = data.books.findIndex((books) => books.id === id )
    data.books.splice(libroIndex, 1);
    writeData(data);
    res.json({message: "El libro fue borrado correctamente"});
});

//Conexion puerto
app.listen(3000, () => {
    console.log('El servidor esta escuchando en el puerto 3000');
}); //utilizamos esta funcion para "escuchar"   