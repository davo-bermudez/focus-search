function SearchResults({ searchList = [] }){
   
    return(
        <section>
            <ul>
                {searchList.map((i) => (
                    <li key={i.id}>
                        <p>{i.search}</p>    
                    </li>
                ))}
            </ul>
        </section>
    )

}

export default SearchResults