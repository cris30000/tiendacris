import React, { useState, useEffect } from 'react';
import { Table, Button, Container, Alert, Modal, Form } from 'react-bootstrap';
import { clientesAPI } from '../services/api';

const ClientesList = () => {
    const [clientes, setClientes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [clienteActual, setClienteActual] = useState({
        nombre: '',
        email: '',
        telefono: '',
        direccion: { calle: '', ciudad: '', codigoPostal: '', pais: '' }
    });

    useEffect(() => {
        fetchClientes();
    }, []);

    const fetchClientes = async () => {
        try {
            const response = await clientesAPI.getAll();
            setClientes(response.data.data || response.data);
            setLoading(false);
        } catch (err) {
            setError('Error al cargar clientes');
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (clienteActual._id) {
                await clientesAPI.update(clienteActual._id, clienteActual);
            } else {
                await clientesAPI.create(clienteActual);
            }
            setShowModal(false);
            fetchClientes();
            resetForm();
        } catch (err) {
            setError('Error al guardar cliente');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('¿Estás seguro de eliminar este cliente?')) {
            try {
                await clientesAPI.delete(id);
                fetchClientes();
            } catch (err) {
                setError('Error al eliminar cliente');
            }
        }
    };

    const resetForm = () => {
        setClienteActual({
            nombre: '',
            email: '',
            telefono: '',
            direccion: { calle: '', ciudad: '', codigoPostal: '', pais: '' }
        });
    };

    if (loading) return <div className="text-center mt-5">Cargando...</div>;

    return (
        <Container className="mt-4">
            <h2>Gestión de Clientes</h2>
            {error && <Alert variant="danger">{error}</Alert>}
            
            <Button variant="primary" onClick={() => setShowModal(true)} className="mb-3">
                Nuevo Cliente
            </Button>

            <Table striped bordered hover>
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Email</th>
                        <th>Teléfono</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {clientes.map(cliente => (
                        <tr key={cliente._id}>
                            <td>{cliente.nombre}</td>
                            <td>{cliente.email}</td>
                            <td>{cliente.telefono}</td>
                            <td>
                                <Button variant="warning" size="sm" onClick={() => {
                                    setClienteActual(cliente);
                                    setShowModal(true);
                                }}>Editar</Button>
                                <Button variant="danger" size="sm" onClick={() => handleDelete(cliente._id)}>Eliminar</Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>

            <Modal show={showModal} onHide={() => setShowModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>{clienteActual._id ? 'Editar' : 'Nuevo'} Cliente</Modal.Title>
                </Modal.Header>
                <Form onSubmit={handleSubmit}>
                    <Modal.Body>
                        <Form.Group className="mb-3">
                            <Form.Label>Nombre</Form.Label>
                            <Form.Control value={clienteActual.nombre} onChange={(e) => setClienteActual({...clienteActual, nombre: e.target.value})} required />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Email</Form.Label>
                            <Form.Control type="email" value={clienteActual.email} onChange={(e) => setClienteActual({...clienteActual, email: e.target.value})} required />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Teléfono</Form.Label>
                            <Form.Control value={clienteActual.telefono} onChange={(e) => setClienteActual({...clienteActual, telefono: e.target.value})} />
                        </Form.Group>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={() => setShowModal(false)}>Cancelar</Button>
                        <Button variant="primary" type="submit">Guardar</Button>
                    </Modal.Footer>
                </Form>
            </Modal>
        </Container>
    );
};

export default ClientesList;