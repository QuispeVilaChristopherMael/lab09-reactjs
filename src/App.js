import React, { Component } from 'react';
import './App.css';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      articulos: [
        { codigo: 1, descripcion: 'Laptop Dell', precio: 1200.00 },
        { codigo: 2, descripcion: 'Mouse Inalámbrico', precio: 25.50 },
        { codigo: 3, descripcion: 'Teclado Mecánico', precio: 80.00 },
        { codigo: 4, descripcion: 'Monitor 24"', precio: 300.00 },
        { codigo: 5, descripcion: 'Audífonos', precio: 45.00 }
      ]
    };
  }

  borrar(cod) {
    var temp = this.state.articulos.filter((el) => el.codigo !== cod);
    this.setState({
      articulos: temp
    });
  }

  render() {
    return (
      <div className="container mt-5">
        <h2 className="mb-4">Listado de Artículos</h2>
        <table className="table table-striped table-bordered">
          <thead className="table-dark">
            <tr>
              <th>Código</th>
              <th>Descripción</th>
              <th>Precio</th>
              <th>Borra?</th>
            </tr>
          </thead>
          <tbody>
            {this.state.articulos.map(elemento => (
              <tr key={elemento.codigo}>
                <td>{elemento.codigo}</td>
                <td>{elemento.descripcion}</td>
                <td>{elemento.precio}</td>
                <td>
                  <button className="btn btn-danger btn-sm" onClick={() => this.borrar(elemento.codigo)}>Borrar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
}

export default App;
