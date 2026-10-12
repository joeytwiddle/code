javascript:(function(){
	var node = document.createElement("style");
	node.type = "text/css";
	node.innerHTML = 'body, img { filter: invert() hue-rotate(180deg) !important; }';
	document.getElementsByTagName("head")[0].appendChild(node);
})()
