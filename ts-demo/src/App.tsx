import {Suspense, useState} from 'react';
import {DndProvider} from 'react-dnd';
import {HTML5Backend} from 'react-dnd-html5-backend';
import Loading from './components/Loading';
import Elements from './routers';

function App() {
  const [loading, setLoading] = useState(false);

  return (
    <>
      <DndProvider backend={HTML5Backend}>
        {loading ? (
          <Loading />
        ) : (
          <>
            <Suspense fallback={<Loading />}>
              <Elements />
            </Suspense>
          </>
        )}
      </DndProvider>
    </>
  );
}

export default App;
