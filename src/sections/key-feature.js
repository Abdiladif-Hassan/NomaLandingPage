/** @jsx jsx */
import { jsx } from 'theme-ui';
import { Container, Grid } from 'theme-ui';
import SectionHeader from '../components/section-header';
import FeatureCardColumn from 'components/feature-card-column.js';
import Performance from 'assets/key-feature/performance.svg';
import Partnership from 'assets/key-feature/partnership.svg';
import Subscription from 'assets/key-feature/subscription.svg';
import Graph from 'assets/key-feature/graph.svg';
import Staff from 'assets/key-feature/staff.svg';
import Inventory from 'assets/key-feature/inventory.svg';
import Support from 'assets/key-feature/support.svg';

const data = [
  {
    id: 1,
    imgSrc: Performance,
    altText: 'Seamless Sales Management',
    title: 'Seamless Sales Management',
    text:
      ' Effortlessly process transactions and track sales. Say goodbye to long queues and delight your customers with quick and hassle-free checkout experiences..',
  },
  {
    id: 2,
    imgSrc: Inventory,
    altText: 'Inventory Optimization',
    title: 'Inventory Optimization',
    text:
      'Take control of your inventory with real-time tracking and automatic alerts for low stock. Optimize your stock levels, reduce wastage, and never miss a sale due to out-of-stock items again.',
  },
  {
    id: 3,
    imgSrc: Staff,
    altText: 'Staff Performance Monitoring',
    title: 'Staff Performance Monitoring',
    text:
      'Efficiently manage your employees with built-in tools for performance tracking. Keep track of employee productivity and make informed decisions for resource allocation.',
  },
  {
    id: 4,
    imgSrc: Graph,
    altText: 'Data-Driven Insights',
    title: 'Data-Driven Insights',
    text:
      'Gain valuable insights into your business performance with comprehensive reports and analytics. Make data-driven decisions, identify trends, and uncover opportunities for growth and improvement.',
  },
];

export default function KeyFeature() {
  return (
    <section sx={{ variant: 'section.keyFeature' }} id="feature">
      <Container>
        <SectionHeader
          slogan="Whats the function"
          title="Meet the feature of product"
        />

        <Grid sx={styles.grid}>
          {data.map((item) => (
            <FeatureCardColumn
              key={item.id}
              src={item.imgSrc}
              alt={item.altText}
              title={item.title}
              text={item.text}
            />
          ))}
        </Grid>
      </Container>
    </section>
  );
}

const styles = {
  grid: {
    width: ['100%', '80%', '100%'],
    mx: 'auto',
    gridGap: [
      '35px 0',
      null,
      '40px 40px',
      '50px 60px',
      '30px',
      '50px 40px',
      '55px 90px',
    ],
    gridTemplateColumns: [
      'repeat(1,1fr)',
      null,
      'repeat(2,1fr)',
      null,
      'repeat(4,1fr)',
    ],
  },
};
