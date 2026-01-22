import React from 'react';
import { Container, Table } from 'react-bootstrap';

function App() {
  return (
    <Container className="mt-5">
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Nomor Bus</th>
            <th>Jam berangkat</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>17.30</td>
          </tr>
          <tr>
            <td>2</td>
            <td>17.50</td>
          </tr>
          <tr>
            <td>1</td>
            <td>18.30</td>
          </tr>
          <tr>
            <td>2</td>
            <td>19.05</td>
          </tr>
        </tbody>
      </Table>
    </Container>
  );
}

export default App;
