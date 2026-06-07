const Filters = ({searchTerm, setSearchTerm, region, setRegion}) => {
    const regions = ['All', 'Africa', 'Americas', 'Antarctic', 'Asia', 'Europe', 'Oceania']

    return (
        <div className="filters">
            <input
                type="text"
                placeholder="Search for a country..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={"search-input"}
            />
            <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className={"region-select"}
            >
                {regions.map((x) => (
                    <option key={x} value={x}>
                        {x === 'All' ? 'All Regions' : x}
                    </option>
                ))}
            </select>
        </div>
    )
}

export default Filters;