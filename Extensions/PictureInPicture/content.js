//┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
(() => {
    //┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
    if (!document.pictureInPictureEnabled) {
        console.warn("[PiP] Not supported on this page.");
        return;
    }
    //┣━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┫
    const getVideo = () => {
        const candidates = [...document.querySelectorAll("video")]
            .filter(v =>
                v.readyState > 0 &&
                v.videoWidth > 0 &&
                !v.disablePictureInPicture
            );
        //┣━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┫
        const playing = candidates.filter(v => !v.paused && !v.ended);
        const pool = playing.length ? playing : candidates;
        //┣━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┫
        return pool.sort((A, B) =>
            (B.videoWidth * B.videoHeight) - (A.videoWidth * A.videoHeight)
        )[0] || null;
    };
    //┣━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┫
    const enterPiP = async () => {
        if (document.pictureInPictureElement) return;
        const video = getVideo();
        if (!video) {
            console.warn("[PiP] No video was found.");
            return;
        }
        try {
            await video.requestPictureInPicture();
        } catch (err) {
            console.error("[PiP]", err);
        }
    };
    //┣━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┫
    const togglePiP = async () => {
        if (document.pictureInPictureElement) {
            try {
                await document.exitPictureInPicture();
            } catch (err) {
                console.error("[PiP]", err);
            }
            return;
        }
        await enterPiP();
    };
    //┣━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┫
    try {
        navigator.mediaSession.setActionHandler("enterpictureinpicture", enterPiP);
    } catch {}
    //┣━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┫
    togglePiP();
    //┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
})();
//┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛