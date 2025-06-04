import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Page from './app/(public)/page';
import Page_prueba from './app/prueba/page';
import Login from '@/app/(public)/login/page';

const App: React.FC = () => {
  return (
    <Router>
      <body className="flex min-h-screen flex-col">
        <Header />
        <main>
          <Switch>
            <Route exact path="/" component={Page} />
            <Route exact path="/prueba" component={Page_prueba} />
            <Route exact path="/login" component={Login} />
          </Switch>
        </main>
        <Footer />
      </body>
    </Router>
  );
};

export default App;
