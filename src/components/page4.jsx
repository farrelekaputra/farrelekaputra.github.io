const Microblog = ({MicroBlog, Header2}) => {
    return(
    <div className="Page4" id="Blog">
        <div className="container2 pt-5 md:pt-2 w-full relative flex flex-col mx-auto h-auto justify-center items-center bg-gradient-to-b from-blue-400 via-blue-600 to-blue-600" id="Page4" style={{marginTop: "-2px"}}>
            <div className="garis absolute flex flex-col top-1/2 start-20 z-10 gap-4">
                <div className="garis-child flex w-80 h-8 rounded-full bg-blue-300/30"></div>
                <div className="garis-child flex ms-10 w-80 h-8 rounded-full bg-blue-300/30"></div>
                <div className="garis-child flex ms-20 w-80 h-8 rounded-full bg-blue-300/30"></div>
            </div>
            <div className="dot-parent absolute flex flex-col top-10 end-36 z-10 gap-4">
                <div className="dot-children flex gap-4">
                    <div className="dot-grandchildren bg-blue-300/40 w-8 h-8 rounded-full"></div>
                    <div className="dot-grandchildren bg-blue-300/40 w-8 h-8 rounded-full"></div>
                    <div className="dot-grandchildren bg-blue-300/40 w-8 h-8 rounded-full"></div>
                    <div className="dot-grandchildren bg-blue-300/40 w-8 h-8 rounded-full"></div>
                    <div className="dot-grandchildren bg-blue-300/40 w-8 h-8 rounded-full"></div>
                    <div className="dot-grandchildren bg-blue-300/40 w-8 h-8 rounded-full"></div>
                </div>
                <div className="dot-children flex gap-4">
                    <div className="dot-grandchildren bg-blue-300/40 w-8 h-8 rounded-full"></div>
                    <div className="dot-grandchildren bg-blue-300/40 w-8 h-8 rounded-full"></div>
                    <div className="dot-grandchildren bg-blue-300/40 w-8 h-8 rounded-full"></div>
                    <div className="dot-grandchildren bg-blue-300/40 w-8 h-8 rounded-full"></div>
                    <div className="dot-grandchildren bg-blue-300/40 w-8 h-8 rounded-full"></div>
                    <div className="dot-grandchildren bg-blue-300/40 w-8 h-8 rounded-full"></div>
                </div>
            </div>
            <div className="content2 flex mx-auto w-10/12 flex-col z-20">
                <h1 className="font3 text-white text-left text-5xl font-semibold pb-3">
                    {Header2}
                </h1>
                <p className="text text-white text-justify text-xl">
                    Karena lumayan banyak waktu ku (nganggur) jadi, nyoba buat bikin micro blog sekalian, coba baca aja kalo iseng hehe.
                </p>
                <div className="activity flex flex-col md:flex-row justify-center gap-8 md:gap-10 pt-10">
                {MicroBlog.map(({ BlogJudul, altJudul, BlogDeskripsi, BlogImg, BlogLink, special }, index) => 
                    <a key={index} href={BlogLink} className="card flex flex-col p-0 md:p-5 justify-center w-full md:w-1/3 md:gap-4 gap-3 h-auto" target="_blank">
                        <img src={BlogImg} alt={altJudul} className={`PortofolioPics bg-white w-full h-auto transition-transform duration-200 transform cursor-pointer ${special ? "hover:opacity-70 hover:scale-100" : "hover:scale-110"}`} />
                        <h1 className="text-white text-left text-2xl font-bold">
                        {BlogJudul}
                        </h1>
                        <p className="caption text-xl text-white text-justify -mt-4">
                        {BlogDeskripsi}
                        </p>
                    </a>                
                )}
                </div>
            </div>
            <div className="wave bottom-0 left-0 z-40 w-full h-auto transform scale-y-[40%] origin-bottom md:-mt-30">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
                    <path fill="#ffffff" fillOpacity="1" d="M0,128L0,256L36.9,256L36.9,320L73.8,320L73.8,160L110.8,160L110.8,192L147.7,192L147.7,64L184.6,64L184.6,96L221.5,96L221.5,256L258.5,256L258.5,160L295.4,160L295.4,64L332.3,64L332.3,224L369.2,224L369.2,224L406.2,224L406.2,96L443.1,96L443.1,256L480,256L480,32L516.9,32L516.9,128L553.8,128L553.8,224L590.8,224L590.8,64L627.7,64L627.7,0L664.6,0L664.6,320L701.5,320L701.5,256L738.5,256L738.5,0L775.4,0L775.4,256L812.3,256L812.3,128L849.2,128L849.2,32L886.2,32L886.2,192L923.1,192L923.1,32L960,32L960,32L996.9,32L996.9,288L1033.8,288L1033.8,160L1070.8,160L1070.8,256L1107.7,256L1107.7,224L1144.6,224L1144.6,32L1181.5,32L1181.5,224L1218.5,224L1218.5,32L1255.4,32L1255.4,32L1292.3,32L1292.3,128L1329.2,128L1329.2,64L1366.2,64L1366.2,288L1403.1,288L1403.1,160L1440,160L1440,320L1403.1,320L1403.1,320L1366.2,320L1366.2,320L1329.2,320L1329.2,320L1292.3,320L1292.3,320L1255.4,320L1255.4,320L1218.5,320L1218.5,320L1181.5,320L1181.5,320L1144.6,320L1144.6,320L1107.7,320L1107.7,320L1070.8,320L1070.8,320L1033.8,320L1033.8,320L996.9,320L996.9,320L960,320L960,320L923.1,320L923.1,320L886.2,320L886.2,320L849.2,320L849.2,320L812.3,320L812.3,320L775.4,320L775.4,320L738.5,320L738.5,320L701.5,320L701.5,320L664.6,320L664.6,320L627.7,320L627.7,320L590.8,320L590.8,320L553.8,320L553.8,320L516.9,320L516.9,320L480,320L480,320L443.1,320L443.1,320L406.2,320L406.2,320L369.2,320L369.2,320L332.3,320L332.3,320L295.4,320L295.4,320L258.5,320L258.5,320L221.5,320L221.5,320L184.6,320L184.6,320L147.7,320L147.7,320L110.8,320L110.8,320L73.8,320L73.8,320L36.9,320L36.9,320L0,320L0,320Z"></path>
                </svg>
            </div>
        </div>
    </div>
    );
}

export default Microblog;