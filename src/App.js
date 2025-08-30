import React, { useState } from 'react';
import { Layout, Menu, theme } from 'antd';
import {
  BookOutlined,
  UserOutlined,
  FileTextOutlined,
  SwapOutlined
} from '@ant-design/icons';
import BookManager from './components/BookManager';
import ReaderManager from './components/ReaderManager';
import BorrowManager from './components/BorrowManager';
import ReportGenerator from './components/ReportGenerator';
import './App.css';

const { Header, Sider, Content } = Layout;

const App = () => {
  const [selectedKey, setSelectedKey] = useState('books');
  const {
    token: { colorBgContainer },
  } = theme.useToken();

  const renderContent = () => {
    switch (selectedKey) {
      case 'books':
        return <BookManager />;
      case 'readers':
        return <ReaderManager />;
      case 'borrows':
        return <BorrowManager />;
      case 'reports':
        return <ReportGenerator />;
      default:
        return <BookManager />;
    }
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider theme="dark">
        <div style={{ 
          height: 32, 
          margin: 16, 
          background: 'rgba(255, 255, 255, 0.2)',
          borderRadius: 6,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontWeight: 'bold'
        }}>
          Библиотека
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[selectedKey]}
          onSelect={({ key }) => setSelectedKey(key)}
          items={[
            {
              key: 'books',
              icon: <BookOutlined />,
              label: 'Книги',
            },
            {
              key: 'readers',
              icon: <UserOutlined />,
              label: 'Читатели',
            },
            {
              key: 'borrows',
              icon: <SwapOutlined />,
              label: 'Выдачи',
            },
            {
              key: 'reports',
              icon: <FileTextOutlined />,
              label: 'Отчеты',
            },
          ]}
        />
      </Sider>
      <Layout>
        <Header style={{ padding: 0, background: colorBgContainer }} />
        <Content style={{ margin: '24px 16px 0', overflow: 'initial' }}>
          <div style={{ 
            padding: 24, 
            background: colorBgContainer,
            minHeight: 360 
          }}>
            {renderContent()}
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default App;