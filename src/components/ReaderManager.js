import React, { useState, useEffect } from 'react';
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  Switch,
  message,
  Space,
  Card
} from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import apiService from '../services/apiService';

const ReaderManager = () => {
  const [readers, setReaders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingReader, setEditingReader] = useState(null);
  const [form] = Form.useForm();

  useEffect(() => {
    loadReaders();
  }, []);

  const loadReaders = async () => {
    setLoading(true);
    try {
      const data = await apiService.getReaders();
      setReaders(data);
    } catch (error) {
      message.error('Ошибка загрузки читателей');
    }
    setLoading(false);
  };

  const handleCreate = () => {
    setEditingReader(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleEdit = (reader) => {
    setEditingReader(reader);
    form.setFieldsValue(reader);
    setModalVisible(true);
  };

  const handleDelete = async (id) => {
    try {
      await apiService.deleteReader(id);
      message.success('Читатель удален');
      loadReaders();
    } catch (error) {
      message.error('Ошибка удаления читателя');
    }
  };

  const handleSubmit = async (values) => {
    try {
      if (editingReader) {
        await apiService.updateReader(editingReader.id, values);
        message.success('Читатель обновлен');
      } else {
        await apiService.createReader(values);
        message.success('Читатель добавлен');
      }
      setModalVisible(false);
      loadReaders();
    } catch (error) {
      message.error('Ошибка сохранения');
    }
  };

  const columns = [
    {
      title: 'Имя',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Телефон',
      dataIndex: 'phone',
      key: 'phone',
    },
    {
      title: 'Дата регистрации',
      dataIndex: 'membershipDate',
      key: 'membershipDate',
    },
    {
      title: 'Активен',
      dataIndex: 'active',
      key: 'active',
      render: (active) => (
        <span style={{ color: active ? 'green' : 'red' }}>
          {active ? 'Да' : 'Нет'}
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
      title="Управление читателями"
      extra={
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={handleCreate}
        >
          Добавить читателя
        </Button>
      }
    >
      <Table
        columns={columns}
        dataSource={readers}
        loading={loading}
        rowKey="id"
      />

      <Modal
        title={editingReader ? 'Редактировать читателя' : 'Добавить читателя'}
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
            name="name"
            label="Имя"
            rules={[{ required: true, message: 'Введите имя' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: 'Введите email' },
              { type: 'email', message: 'Неверный формат email' }
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="phone"
            label="Телефон"
            rules={[{ required: true, message: 'Введите телефон' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="membershipDate"
            label="Дата регистрации"
            rules={[{ required: true, message: 'Введите дату' }]}
          >
            <Input type="date" />
          </Form.Item>

          <Form.Item
            name="active"
            label="Активен"
            valuePropName="checked"
          >
            <Switch />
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

export default ReaderManager;