const Tab = ({ tabData, setField, field }) => {

    return (
            <div className='rounded-full flex gap-4 bg-richblack-800 px-2 py-1 w-fit
            border-b-2 border-richblack-600 my-6'>
                {
                    tabData.map((tab) => (
                        <button className={`${field === tab.type ?
                            "bg-richblack-900 text-richblack-5" :
                            "bg-transparent text-richblack-200"}
                        px-5 py-2 cursor-pointer rounded-full transition-all duration-200`}
                            key={tab.id}
                            onClick={() => { setField(tab.type) }}>
                            {tab?.tabName}
                        </button>
                    ))
                }
            </div>
    )
}

export default Tab
