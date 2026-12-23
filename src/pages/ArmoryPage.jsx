import Armory from '../features/armory/Armory';
import usePageTitle from '../hooks/usePageTitle';

const ArmoryPage = () => {
    usePageTitle('Armory');

    return (
        <main className="page-wrapper armory-page">
            <Armory />
        </main>
    );
};

export default ArmoryPage;
