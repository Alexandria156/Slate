const displayMediaOptions = {
  video: {
    displaySurface: "browser",
  },
  audio: {
    suppressLocalAudioPlayback: false,
  },
  preferCurrentTab: false,
  selfBrowserSurface: "exclude",
  systemAudio: "exclude",
  surfaceSwitching: "include",
  monitorTypeSurfaces: "include",
};

const mediaStream = await navigator.mediaDevices.getDisplayMedia(displayMediaOptions);
const videoStream = mediaStream.getVideoTracks()[0];
const screenshot = new ImageCapture();
const bitmap = await screenshot.grabFrame();

const canvas = document.createElement("canvas");
canvas.width = bitmap.width;
canvas.height = bitmap.height;
canvas.getContext("2d").drawImage(bitmap,0,0);


