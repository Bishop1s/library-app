import React, { useState, useEffect } from 'react';
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  Select,
  message,
  Space,
  Card
} from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import apiService from '../services/apiService';

const { Option } = Select;

const BookManager = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [form] = Form.useForm();

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    setLoading(true);
    try {
      const data = await apiService.getBooks();
      setBooks(data);
    } catch (error) {
      message.error('Ошибка загрузки книг');
    }
    setLoading(false);
  };

  const handleCreate = () => {
    setEditingBook(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleEdit = (book) => {
    setEditingBook(book);
    form.setFieldsValue(book);
    setModalVisible(true);
  };

  const handleDelete = async (id) => {
    try {
      await apiService.deleteBook(id);
      message.success('Книга удалена');
      loadBooks();
    } catch (error) {
      message.error('Ошибка удаления книги');
    }
  };

  const handleSubmit = async (values) => {
    try {
      if (editingBook) {
        await apiService.updateBook(editingBook.id, values);
        message.success('Книга обновлена');
      } else {
        await apiService.createBook(values);
        message.success('Книга добавлена');
      }
      setModalVisible(false);
      loadBooks();
    } catch (error) {
      message.error('Ошибка сохранения');
    }
  };

  const columns = [
    {
      title: 'Название',
      dataIndex: 'title',
      key: 'title',
    },
    {
      title: 'Автор',
      dataIndex: 'author',
      key: 'author',
    },
    {
      title: 'Жанр',
      dataIndex: 'genre',
      key: 'genre',
    },
    {
      title: 'Год',
      dataIndex: 'year',
      key: 'year',
    },
    {
      title: 'Статус',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <span style={{ color: status === 'available' ? 'green' : 'red' }}>
          {status === 'available' ? 'Доступна' : 'Выдана'}
        </span>
      ),
    },
    {
      title: 'Действия',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Button
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            Редактировать
          </Button>
          <Button
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record.id)}
          >
            Удалить
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <Card
      title="Управление книгами"
      extra={
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={handleCreate}
        >
          Добавить книгу
        </Button>
      }
    >
      <Table
        columns={columns}
        dataSource={books}
        loading={loading}
        rowKey="id"
      />

      <Modal
        title={editingBook ? 'Редактировать книгу' : 'Добавить книгу'}
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
        >
          <Form.Item
            name="title"
            label="Название"
            rules={[{ required: true, message: 'Введите название' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="author"
            label="Автор"
            rules={[{ required: true, message: 'Введите автора' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="genre"
            label="Жанр"
            rules={[{ required: true, message: 'Введите жанр' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="year"
            label="Год издания"
            rules={[{ required: true, message: 'Введите год' }]}
          >
            <Input type="number" />
          </Form.Item>

          <Form.Item
            name="isbn"
            label="ISBN"
            rules={[{ required: true, message: 'Введите ISBN' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit">
                Сохранить
              </Button>
              <Button onClick={() => setModalVisible(false)}>
                Отмена
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};

export default BookManager;