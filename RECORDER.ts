/**
 * הרחבת השמעת דגימות קול שהוקלטו במייקוד
 */
//% color=#e67e22 icon="\uf130" block="השמעת דגימות"
namespace PreRecordedAudio {

    /**
     * מנגן דגימת קול שהוקלטה או הועלתה בממשק המייקוד
     * @param sample דגימת הקול מהממשק
     */
    //% block="נגן הקלטה %sample"
    export function playSample(sample: audio.AudioSample): void {
        sample.play();
    }
}
