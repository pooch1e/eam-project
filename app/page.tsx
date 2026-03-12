import Header from './features/header/Header';
import TreeContainer from './features/tree/TreeContainer';

export default function Home() {
  return (
    <main className="p-2 bg-gray-50">
      <Header />
      <TreeContainer />
    </main>
  );
}
