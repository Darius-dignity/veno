import { useParams } from "react-router-dom"

const CategoryPage = () => {

    const { categoryId } = useParams()
    console.log(categoryId)
    console.log(useParams())

    return (
        <div>
            {categoryId}
        </div>
    )
}

export default CategoryPage