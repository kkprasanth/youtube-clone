import Sidebar from "../sidebar/Sidebar";
import Feed from "../feed/Feed";


export default function Home({sidebar}) {
    return (
        <>
            <Sidebar sidebar={sidebar} />
            <div className={`container ${sidebar ? "" : "large-container"}`}>
                <Feed />
            </div>
        </>
    )
}