import Container from '@/components/Container'
import Homebanner from '@/components/Homebanner'
import HomeCategory from '@/components/HomeCategory'
import ProductGrid from '@/components/ProductGrid'
import { productTypes } from '@/constants/data'
import Extradata from '@/components/extradata'
import LatestBlog from '@/components/LatestBlog'


function page() {
  return (
    <Container className=' '>
      <Homebanner />
      <ProductGrid />
      <HomeCategory categories={productTypes} />
      <Extradata/>
      <LatestBlog/>
    </Container>
  )
}

export default page;
