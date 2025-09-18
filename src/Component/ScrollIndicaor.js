import React from "react";
import './Scroll.css';

function ScrollIndicator({ url }) {

    const [data, setData] = React.useState([]);
    const [status, setStatus] = React.useState(false);
    const scrollbar = React.useRef();

    async function fetcher(url) {
        setStatus(true);
        const response = await fetch(url);
        const json = await response.json();
        if (json.products.length > 0) {
            setData(json.products);
            setStatus(false);
        }
    }

    function handleScroll() {
        let winScroll = document.documentElement.scrollTop || document.body.scrollTop;
        let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        let scrolled = (winScroll / height) * 100;
        scrollbar.current.style.width = scrolled + "%";
    }

    React.useEffect(() => {
        fetcher(url);
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        }
    }, [url])

    return (
        <>
            <nav><h1>Custom Scroll Indicator</h1>
                <div className="scroll-container"></div>
                <div className="scrollbar" ref={scrollbar}></div>
            </nav>
            {status && <p className="loading">Loading Data...</p>}
            <div className="title-container">
                {data.map((value) => (
                    <p key={value.id} className="title">{value.title}</p>
                ))}
            </div>
        </>
    )
}

export default ScrollIndicator;