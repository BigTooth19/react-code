import { Suspense, useState } from "react";
import Loading from "./components/Loading";
import AxiosService from "./plugin/request";
import Elements from "./router";
/** 当前时间轴 */
function App() {
  const [loading] = useState(false);

  return (
    <div className="container">
      <AxiosService />
      {loading ? (
        <Loading />
      ) : (
        <Suspense fallback={<Loading />}>
          <Elements />
        </Suspense>
      )}
    </div>
  );
}

export default App;
