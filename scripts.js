var activeTab = 'about';

function tabLinkClickHandler(tab, fromAnchor) {
	if (tab === activeTab) return;

	if (fromAnchor) {
		document.layers[activeTab].visibility = 'hide'
		document.layers[tab].visibility = 'show'

		activeTab = tab;
	} else if (!fromAnchor) {
		document.getElementById(activeTab).style.display = 'none';
		document.getElementById(activeTab + '-link').className = 'tab-control';
		document.getElementById(tab).style.display = 'block';
		document.getElementById(tab + '-link').className = 'tab-control-active';
		activeTab = tab;
	}
}