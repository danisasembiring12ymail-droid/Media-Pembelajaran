function ExecuteScript(strId)
{
  switch (strId)
  {
      case "6QMgL0vqNnP":
        Script1();
        break;
  }
}

function Script1()
{
  var audio = document.getElementById('bgSong');
audio.src="Backsound 1.mp3";
audio.load();
audio.play();
audio.volume = 0.4;
}

