function Header() {
    return (
        <>
            <div className="bg-blue-300 flex justify-evenly items-center h-20">
                <div>
                    <h2 className="text-5xl">Logo</h2>
                </div>
                <div>
                    <button className="text-5xl hover:bg-blue-400 cursor-pointer">Register</button>
                </div>
                <div>
                    <button className="text-5xl hover:bg-blue-400 cursor-pointer">Login</button>
                </div>
            </div>
        </>
    )

}

export default Header;