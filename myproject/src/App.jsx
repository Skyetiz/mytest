import React from 'react';
import { Flex, Progress } from 'antd';
const App = () => (
  <>
    <Flex gap="small" vertical>
      <Progress percent={30} />
      <Progress percent={50} status="active" />
      <Progress percent={70} status="exception" />
      <Progress percent={100} />
      <Progress percent={50} showInfo={false} />
    </Flex>
    <Flex vertical gap="small" style={{ width: 180 }}>
      <Progress percent={30} size="small" />
      <Progress percent={50} size="small" status="active" />
      <Progress percent={70} size="small" status="exception" />
      <Progress percent={100} size="small" />
    </Flex>
  </>
);

export default App;