import {LoadingOutlined} from '@ant-design/icons';
import {Spin} from 'antd';
import styles from './index.module.scss';

function Loading() {
  const antIcon = <LoadingOutlined style={{fontSize: 24}} spin />;
  return (
    <div className={styles.body}>
      <Spin indicator={antIcon} />
    </div>
  );
}

export default Loading;
