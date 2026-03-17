const Contact = () => {
    return(
        <div>
            <h1 className="font-bold text-3xl m-4 p-4">Contact Us</h1>
            <form>
                <input type="text" placeholder="name" className="ml-8 mr-2 p-2 border border-black rounded-lg"/>
                <input type="text" placeholder="message" className="p-2 m-2 border border-black rounded-lg"/>
                <button className="px-4 py-2 m-2 text-white border border-black rounded-lg bg-black cursor-pointer">Submit</button>
            </form>
        </div>
    )
}

export default Contact;