
function Searchbox({input, setImput, inputRef, focus, deleteAndF}){

    function handleSubmit(e){
        e.preventDefault()
    }


    return(
        <section>
            <form
            onSubmit={handleSubmit}
            action="">
                <input className="b"
                onChange= {(e)=>setImput(e.target.value)}
                value={input}
                ref={inputRef} 
                type="text"/>
                <button onClick={focus}>focus</button>
                <button onClick={deleteAndF}>clear</button>
            </form>
            
        </section>
    )

}

export default Searchbox