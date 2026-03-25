const Countdown = () => {
    // Esto ha sido una odisea entenderlo, pero con el modo aprendizaje al menos lo he entendido un poco xD
    const targetDate = new Date("2026-03-29T12:00:00-05:00");
    const now = new Date();
    const diff = targetDate - now;

    const seconds = Math.floor(diff / 1000) % 60;
    const minutes = Math.floor(diff / (1000 * 60)) % 60;
    const hours = Math.floor(diff / (1000 * 60 * 60)) % 24;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    return (
        <div
            className="container-fluid vh-100 d-flex flex-column justify-content-center align-items-center text-white text-center"
            style={{
                backgroundImage: "url('https://endfield.wiki.gg/images/Rossi_Splash_Art.png?f5a17e=&format=original')",
                backgroundSize: "cover",
                backgroundPosition: "center"
            }}
        >
            <div className="bg-dark bg-opacity-75 p-4 rounded">

                <h1 className="mb-3 rossi">Rossi</h1>
                <h3 className="mb-3">Coming Soon</h3>

                <h2 className="downNumbers">
                    {days}d {hours}h {minutes}m {seconds}s
                </h2>

                <p className="mt-3 available">
                    Available on March 29, 2026 at 12:00 (UTC-5)
                </p>

            </div>
        </div>
    );
};

export default Countdown;