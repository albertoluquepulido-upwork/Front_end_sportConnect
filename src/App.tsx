import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Page from './app/(public)/page';
import Page_prueba from './app/prueba/page';
import Login from '@/app/(public)/login/page';
import AboutPage from './pages/AboutPage';

const App: React.FC = () => {
    return (
        <Router>
            <body className="flex flex-col min-h-screen">
                <Header />
                <main>
                    <Switch>
                        <Route exact path="/" component={Page} />
                        <Route exact path="/prueba" component={Page_prueba} />
                        <Route exact path="/login" component={Login}/>
                        <!--<Route path="/about" component={AboutPage} />-->
                    </Switch>
                </main>
                <Footer />
            </body>
        </Router>
    );
};

export default App;
