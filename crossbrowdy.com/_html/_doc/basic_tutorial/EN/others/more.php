<?php if (!defined("CROSSBROWDY_WEB") || CROSSBROWDY_WEB !== "YES") { exit(); } ?>

<p>
	Here are some other interesting functions:
</p>
<pre><code class="language-javascript line-numbers match-braces rainbow-braces">
	//Calls a function once as it was one of the calls of a "symmetric" interval of a series of calls, having in mind the time taken by previous calls:
	CB_symmetricCall(function(timeCalled) { CB_console("Function called!"); }, 1000, "interval_id"); //Similar to 'requestAnimationFrame'.
	
	//Clears the stored last time used by 'CB_symmetricCall' for a given symmetric interval identifier:
	CB_symmetricCallClear("interval_id"); //Note that we could also add a second parameter set to "true" to perform a clearTimeout automatically to the internal timeout ID stored.
</code></pre>

<p>
	Note that many other features
	(such as
	<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/now" target="_blank">Date.now</a>,
	<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank">Promise</a>,
	<a href="https://developer.mozilla.org/en-US/docs/Web/API/window/requestAnimationFrame" target="_blank">requestAnimationFrame</a>,
	<a href="https://developer.mozilla.org/en-US/docs/Web/API/Performance/now" target="_blank">performance.now</a>,
	etc.)
	will be present even when they are not natively supported, using polyfills automatically when needed.
</p>

<p>
	Check the <a href="api/index.html" target="_blank">API documentation</a> to read more about some <a href="api/global.html" target="_blank">global functions and variables</a>.
</p>