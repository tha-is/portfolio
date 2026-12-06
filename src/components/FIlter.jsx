import useState from "react";

const Filter = () => {
    const [selectedCategory, setSelectedCategory] = useState("all");

    const categories = [
        { id: "all", name: "Todos" },
        { id: "web", name: "Desenvolvimento Web" },
        { id: "data", name: "Análise de Dados" },
        { id: "automation", name: "Automação" }
    ];

    const handleCategoryChange = (categoryId) => {
        setSelectedCategory(categoryId);
    };

    return (
        <div className="filter">
            <h3>Filtros</h3>
            <div className="filter__options">
                {categories.map((category) => (
                    <button
                        key={category.id}
                        className={`filter__button ${selectedCategory === category.id ? "active" : ""}`}
                        onClick={() => handleCategoryChange(category.id)}
                    >
                        {category.name}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default Filter;