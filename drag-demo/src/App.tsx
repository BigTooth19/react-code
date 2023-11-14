import {Suspense, useState} from 'react';
import Loading from './components/Loading';
import Elements from './routers';

function App() {
  const [loading, setLoading] = useState(false);

  return (
    <>
      {loading ? (
        <Loading />
      ) : (
        <>
          <Suspense fallback={<Loading />}>
            <Elements />
          </Suspense>
        </>
      )}
    </>
  );
}

export default App;
