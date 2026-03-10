const { sequelize } = require('./src/config/database');
const { Producto } = require('./src/models/Productos');

async function main() {
    try {
        // Sincroniza el modelo con la base de datos
        await sequelize.sync({ force: true });
        console.log('Base de datos sincronizada.');

        // Crear un nuevo producto
        const nuevoProducto = await Producto.create({ nombre: 'Laptop', precio: 1200.50 });
        console.log('Producto creado:', nuevoProducto.toJSON());

        // Leer productos
        const todosLosProductos = await Producto.findAll();
        const producto = await Producto.findByPk(1);
        console.log('Productos encontrados:', todosLosProductos.map(p => p.toJSON()));
        console.log('Producto encontrado:', producto.toJSON());

        // Actualizar un producto
        const productoActualizado = await Producto.update({ precio: 1150.00 }, { where: { id: 1 } });
        console.log('Producto actualizado:', productoActualizado);

        // Eliminar un producto
        const productoEliminado = await Producto.destroy({ where: { id: nuevoProducto.id } });
        console.log('Producto eliminado:', productoEliminado);
    } catch (error) {
        console.error('Error en la operación:', error);
    } finally {
        await sequelize.close();
        console.log('Conexión a la base de datos cerrada.');
    }
}

main();