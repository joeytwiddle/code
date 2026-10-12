javascript:(function(){
	var styleId = "invert-full-style";
	if (!document.getElementById(styleId)) {
		var node = document.createElement("style");
		node.id = styleId;
		node.type = "text/css";
		node.innerHTML = 'body.invert-full, body.invert-full img { filter: invert() hue-rotate(180deg) !important; }';
		document.getElementsByTagName("head")[0].appendChild(node);
	}
	document.body.classList.toggle("invert-full");
})()
