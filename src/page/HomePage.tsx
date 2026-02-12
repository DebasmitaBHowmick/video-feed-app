
import CategorySection from "../components/feed/CategorySection";
import { categories } from "../data/video";


const HomePage = () => {
  return (
    <div className="bg-black text-white min-h-screen">
      <h1 className="text-xl font-semibold p-4 text-center">Discover</h1>

      {/* Mapping categories */}
      {categories.map((category)=> (
        <CategorySection key={category.slug} category ={category}/>
      ))}
    </div>
  )
}

export default HomePage