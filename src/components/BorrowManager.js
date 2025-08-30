import React, { useState, useEffect } from 'react';
import {
  Table,
  Button,
  Modal,
  Form,
  Select,
  message,
  Space,
  Card,
  Tag
} from 'antd';
import { PlusOutlined, CheckOutlined } from '@ant-design/icons';
import apiService from '../services/apiService';

const { Option } = Select;

const BorrowManager = () => {
  const [borrows, setBorrows] = useState([]);
  const [books, setBooks] = useState([]);
  const [readers, setReaders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [borrowsData, booksData, readersData] = await Promise.all([
        apiService.getBorrows(),
        apiService.getBooks(),
        apiService.getReaders()
      ]);
      
      setBorrows(borrowsData);
      setBooks(booksData.filter(book => book.status === 'available'));
      setReaders(readersData.filter(reader => reader.active));
    } catch (error) {
      message.error('Ошибка загрузки данных');
    }
    setLoading(false);
  };

  const handleBorrow = () => {
    form.resetFields();
    setModalVisible(true);
  };

  const handleReturn = async (borrowId) => {
    try {
      await apiService.returnBook(borrowId);
      message.success('Книга возвращена');
      loadData();
    } catch (error) {
      message.error('Ошибка возврата книги');
    }
  };

  const handleSubmit = async (values) => {
    try {
      await apiService.borrowBook(values);
      message.success('Книга выдана');
      setModalVisible(false);
      loadData();
    } catch (error) {
      message.error('Ошибка выдачи книги');
    }
  };

  const columns = [
    {
      title: 'Книга',
      dataIndex: ['book', 'title'],
      key: 'book',
    },
    {
      title: 'Читатель',
      dataIndex: ['reader', 'name'],
      key: 'reader',
    },
    {
      title: 'Дата выдачи',
      dataIndex: 'borrowDate',
      key: 'borrowDate',
    },
    {
      title: 'Дата возврата',
      dataIndex: 'returnDate',
      key: 'returnDate',
      render: (date) => date || 'Не возвращена',
    },
    {
      title: 'Статус',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={status === 'active' ? 'green' : 'blue'}>
          {status === 'active' ? 'Активна' : 'Возвращена'}
        </Tag>
      ),
    },
    {
      title: 'Действия',
      key: 'actions',
      render: (_, record) => (
        record.status === 'active' && (
          <Button
            type="primary"
            icon={<CheckOutlined />}
            onClick={() => handleReturn(record.id)}
          >
            Вернуть
          </Button>
        )
      ),
    },
  ];

  return (
    <Card
      title="Управление выдачами"
      extra={
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={handleBorrow}
        >
          Выдать книгу
        </Button>
      }
    >
      <Table
        columns={columns}
        dataSource={borrows}
        loading={loading}
        rowKey="id"
      />

      <Modal
        title="Выдать книгу"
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
            name="bookId"
            label="Книга"
            rules={[{ required: true, message: 'Выберите книгу' }]}
          >
            <Select placeholder="Выберите книгу">
              {books.map(book => (
                <Option key={book.id} value={book.id}>
                  {book.title} - {book.author}
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="readerId"
            label="Читатель"
            rules={[{ required: true, message: 'Выберите читателя' }]}
          >
            <Select placeholder="Выберите читателя">
              {readers.map(reader => (
                <Option key={reader.id} value={reader.id}>
                  {reader.name} - {reader.email}
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit">
                Выдать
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

export default BorrowManager;