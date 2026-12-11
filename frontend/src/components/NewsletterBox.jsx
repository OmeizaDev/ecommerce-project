

const NewsletterBox = () => {

    const onSubmitHandler = (e) => {
        e.preventDefault()
    }

    return (
        <div className="text-center">
            <p className="text-2xl font-medium text-gray-800">Subscribe Now & Get 20% Off</p>
            <p className="text-gray-400 mt-3">Lorem ipsum is simply dummy text of the printing and type setting industry.</p>
            <form onSubmit={onSubmitHandler} className="w-full rounded-lg sm:w-1/2 flex items-center gap-3 mx-auto my-6 border border-gray-300 pl-5">
                <input className="w-full sm:flex-1 outline-none" required type="email" placeholder="Enter your email" />
                <button type="submit"
                    className="bg-primary text-white text-sm px-10 py-4 rounded-r-lg hover:scale-110 transition ease-in-out cursor-pointer">
                    SUBSCRIBE
                </button>
            </form>
        </div>
    )
}

export default NewsletterBox