import React, { useState } from 'react';
import { Card, Button, Table, Statistic, Row, Col, message, Tag } from 'antd';
import { FileTextOutlined, ReloadOutlined } from '@ant-design/icons';
import apiService from '../services/apiService';

const ReportGenerator = () => {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);

  const generateReport = async () => {
    setLoading(true);
    try {
      const reportData = await apiService.generateReport();
      setReport(reportData);
      message.success('Отчет сгенерирован');
    } catch (error) {
      message.error('Ошибка генерации отчета');
    }
    setLoading(false);
  };

  const statsColumns = [
    {
      title: 'Показатель',
      dataIndex: 'label',
      key: 'label',
    },
    {
      title: 'Значение',
      dataIndex: 'value',
      key: 'value',
    },
  ];

  const recentBorrowsColumns = [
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
      title: 'Статус',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={status === 'active' ? 'green' : 'blue'}>
          {status === 'active' ? 'Активна' : 'Возвращена'}
        </Tag>
      ),
    },
  ];

  if (!report) {
    return (
      <Card>
        <Button
          type="primary"
          icon={<FileTextOutlined />}
          loading={loading}
          onClick={generateReport}
          size="large"
        >
          Сгенерировать отчет
        </Button>
      </Card>
    );
  }

  const statsData = [
    { label: 'Всего книг', value: report.totalBooks },
    { label: 'Доступно книг', value: report.availableBooks },
    { label: 'Выдано книг', value: report.borrowedBooks },
    { label: 'Всего читателей', value: report.totalReaders },
    { label: 'Активных выдач', value: report.activeBorrows },
    { label: 'Популярный жанр', value: report.popularGenre || 'Нет данных' },
  ];

  return (
    <Card
      title="Отчет библиотеки"
      extra={
        <Button
          icon={<ReloadOutlined />}
          onClick={generateReport}
          loading={loading}
        >
          Обновить отчет
        </Button>
      }
    >
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={6}>
          <Statistic
            title="Всего книг"
            value={report.totalBooks}
            valueStyle={{ color: '#3f8600' }}
          />
        </Col>
        <Col span={6}>
          <Statistic
            title="Доступно"
            value={report.availableBooks}
            valueStyle={{ color: '#3f8600' }}
          />
        </Col>
        <Col span={6}>
          <Statistic
            title="Выдано"
            value={report.borrowedBooks}
            valueStyle={{ color: '#cf1322' }}
          />
        </Col>
        <Col span={6}>
          <Statistic
            title="Читателей"
            value={report.totalReaders}
          />
        </Col>
      </Row>

      <Table
        columns={statsColumns}
        dataSource={statsData}
        pagination={false}
        style={{ marginBottom: 24 }}
        title={() => 'Статистика библиотеки'}
      />

      <h3>Последние выдачи книг</h3>
      <Table
        columns={recentBorrowsColumns}
        dataSource={report.recentBorrows.map((borrow, index) => ({
          ...borrow,
          key: index
        }))}
        pagination={false}
      />
    </Card>
  );
};

export default ReportGenerator;