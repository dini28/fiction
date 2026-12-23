import Careers from '../features/careers/Careers';
import usePageTitle from '../hooks/usePageTitle';

const CareersPage = () => {
    usePageTitle('Careers');

    return (
        <main className="page-wrapper careers-page">
            <Careers />
        </main>
    );
};

export default CareersPage;
