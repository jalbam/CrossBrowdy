CrossBrowdy 
============ 
by [Joan Alba Maldonado](https://joanalbamaldonado.com/ "Joan Alba Maldonado's home page") (joanalbamaldonadoNO_SPAM_PLEASE AT gmail DOT com, without NO_SPAM_PLEASE)

Your cross-browser brodie!

[CrossBrowdy](https://crossbrowdy.com/ "CrossBrowdy web site") is a Multimedia JavaScript framework that can be used to create real cross-platform and hybrid game engines, games, emulators, multimedia libraries and apps.

It is compatible with web browsers, desktop and laptop computers, mobile devices (phones, tablets), desktop and handheld video game consoles, TV sets, smart watches, embedded devices and many others.

It is open source and free.

Main web site: [https://crossbrowdy.com/](https://crossbrowdy.com/ "CrossBrowdy web site")


# About &amp; FAQ
Visit the [About &amp; FAQ section](https://crossbrowdy.com/about "About &amp; FAQ") to know more about [CrossBrowdy](https://crossbrowdy.com/ "CrossBrowdy web site").


# Download
To include it in your project and start using it, the most common way to download [CrossBrowdy](https://crossbrowdy.com/ "CrossBrowdy web site") for production is through the [Download section](https://crossbrowdy.com/download "Download CrossBrowdy") from the official web site.

You can also download [CrossBrowdy](https://crossbrowdy.com/ "CrossBrowdy web site") from [the GitHub repository](https://github.com/jalbam/CrossBrowdy/ "CrossBrowdy's GitHub repository") directly. Just download the whole content of the **[dist/](https://github.com/jalbam/CrossBrowdy/blob/master/dist/)** folder.

Alternatively, from the command line (shell), you can also use one of the following commands to download [CrossBrowdy](https://crossbrowdy.com/ "CrossBrowdy web site") while you are in your project folder:


## Using **[Yarn](https://yarnpkg.com/en/package/crossbrowdy "CrossBrowdy's Yarn package")**:
```
yarn add crossbrowdy 
```


## Using **[npm](https://www.npmjs.com/package/crossbrowdy "CrossBrowdy's npm package")**:
```
npm i crossbrowdy 
```


## Using **pnpm**:
```
pnpm i crossbrowdy 
```


## Using **Bower**:
```
bower install jalbam/crossbrowdy --save 
```

**Note**: [Yarn](https://yarnpkg.com/en/package/crossbrowdy "CrossBrowdy's Yarn package"), [npm](https://www.npmjs.com/package/crossbrowdy "CrossBrowdy's npm package"), pnpm and Bower will also download the [API documentation](https://crossbrowdy.com/api/ "CrossBrowdy API documentation").


# Hotlinking
Instead of downloading CrossBrowdy, you can [hotlink](https://en.wikipedia.org/wiki/Inline_linking) it by directly pointing to a version available online. For instance this way you will be pointing to the last version:
```html
<script src="https://crossbrowdy.com/CrossBrowdy/CrossBrowdy.js" type="text/javascript" language="javascript"></script><!-- "type" and "language" parameters for legacy clients. -->
```
You can find a list of some [CDN providers](https://en.wikipedia.org/wiki/Content_delivery_network) in the [Download section](https://crossbrowdy.com/download#cdn_providers "CDN providers for CrossBrowdy") of the official web site. Thanks to them, you will be able to always use the last up-to-date version or even to point to a specific version you may prefer.

Have in mind that including the CrossBrowdy main file from a [CDN provider](https://en.wikipedia.org/wiki/Content_delivery_network) should never be done for production. This [hotlinking method](https://en.wikipedia.org/wiki/Inline_linking) can be useful just for testing purposes. Some features might not work properly using this way and availability cannot be always guaranteed.


# Getting started
Just include the main JavaScript file, which is called _CrossBrowdy.js_, in your HTML file. The recommended place to include this main JavaScript file is inside the head section (inside the [&lt;head&gt; tag](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/head)) of the document.

## Here you have a simple example:
```html
<!DOCTYPE html>
<html>
	<head>
		<meta http-equiv="content-type" content="text/html; charset=utf-8" />
		<title>My first CrossBrowdy project!</title>
		<script src="CrossBrowdy/CrossBrowdy.js" type="text/javascript" language="javascript"></script><!-- "type" and "language" parameters for legacy clients. -->
		<script type="text/javascript" language="javascript">
		<!--
			CB_init(main); //It will call the "main" function when ready.

			//This function will be called when CrossBrowdy is ready:
			function main()
			{
				//Now, you can start using CrossBrowdy here...
				CB_console("CrossBrowdy started!");
			}
		// -->
		</script>
	</head>
	<body>
		<!-- The "CB_console" element will be used automatically in the case that the client does not support console: -->
		<div id="CB_console" style="display:none; visibility:hidden; overflow:scroll;">
			<span style="font-weight:bold;">Console:</span><br />
		</div>
	</body>
</html>
```
Visit the [Getting started topic](https://crossbrowdy.com/basic_tutorial/general/getting_started/ "Getting started with CrossBrowdy") from the [Basic tutorial](https://crossbrowdy.com/guides#basic_tutorial "CrossBrowdy's Basic tutorial") to learn more.


# Usage
Visit the [Guides &amp; Tutorials section](https://crossbrowdy.com/guides "Guides &amp; Tutorials for CrossBrowdy") to get all the information you may need.


# Learn
Check the [Basic tutorial](https://crossbrowdy.com/guides#basic_tutorial "CrossBrowdy's Basic tutorial") to learn how to use it.


# Examples
Check the [Examples section](https://crossbrowdy.com/guides#examples "CrossBrowdy examples") to see some live examples and learn through their code.


# API documentation
For more technical documentation, visit the [API documentation section](https://crossbrowdy.com/api/ "CrossBrowdy API documentation").

There is also a [structure diagram](https://crossbrowdy.com/api/crossbrowdy_structure_diagram.html) that can be useful to get an abstract idea about the logic structure used by [CrossBrowdy](https://crossbrowdy.com/ "CrossBrowdy web site").


# News
Visit the [News section](https://crossbrowdy.com/news "CrossBrowdy News") to keep up to date.


# Help
Check ["_I still have a problem, doubt or suggestion. What can I do?_"](https://crossbrowdy.com/about#i_have_a_problem_doubt_or_suggestion_what_can_i_do).


# Community & Get Involved
Visit the [Community & Get Involved section](https://crossbrowdy.com/community "Community & Get Involved") to access the [CrossBrowdy](https://crossbrowdy.com/ "CrossBrowdy web site") community through different ways and also to get involved and contribute with its development.

Please, before contributing, do not forget to read first the [code of conduct](https://github.com/jalbam/CrossBrowdy/blob/master/CODE_OF_CONDUCT.md) and [contributing](https://github.com/jalbam/CrossBrowdy/blob/master/CONTRIBUTING.md) documents.


# Credits
CrossBrowdy project was created by [Joan Alba Maldonado (aka Juan Alba Maldonado)](https://joanalbamaldonado.com/ "Joan Alba Maldonado's home page").
It also uses some external libraries and "third-party" code. The name of these libraries and the name of the authors of these libraries and that other code can be found in the source code as well as in the splash screen (if it was no disabled) and in the console when CrossBrowdy is loading. As this information may vary with each version, it is not included here. 


# License
The content from the [API documentation](https://crossbrowdy.com/api/ "CrossBrowdy API documentation"), the content from the [official web site](https://crossbrowdy.com/ "CrossBrowdy web site"), including tutorials, examples, etc. created by [Joan Alba Maldonado (aka Juan Alba Maldonado)](https://joanalbamaldonado.com/ "Joan Alba Maldonado's home page") is licensed under a [Creative Commons Attribution 4.0 International license](https://creativecommons.org/licenses/by/4.0/) (SPDX short identifier: "_CC BY 4.0_").

The code written by [Joan Alba Maldonado (aka Juan Alba Maldonado)](https://joanalbamaldonado.com/ "Joan Alba Maldonado's home page"), which genuinely belongs to the [CrossBrowdy](https://crossbrowdy.com/ "CrossBrowdy project") project, is licensed under the [2-Clause BSD License](https://choosealicense.com/licenses/bsd-2-clause/) (aka "_Simplified BSD License_" or "_FreeBSD License_", SPDX short identifier: "_BSD-2-Clause_").

Apart from that, it is important to take into account that [CrossBrowdy](https://crossbrowdy.com/ "CrossBrowdy web site") uses some external libraries and some code which may have their own license each. It is important to respect each license properly as the responsibility will always lie with you.

See more at ["_What is the CrossBrowdy's copyright and license?_"](https://crossbrowdy.com/about#what_is_the_crossbrowdy_copyright_and_license).


# LLMS files
- [llms.txt](https://crossbrowdy.com/llms.txt)
- [llms-about-and-faq.txt](https://crossbrowdy.com/llms-about-and-faq.txt)
- [llms-tutorial.txt](https://crossbrowdy.com/llms-tutorial.txt)
- [llms-examples.txt](https://crossbrowdy.com/llms-examples.txt)
- [llms-examples-full.txt](https://crossbrowdy.com/llms-examples-full.txt)
- [llms-source-code.txt](https://crossbrowdy.com/llms-source-code.txt)
- [llms-source-code-full.txt](https://crossbrowdy.com/llms-source-code-full.txt)
- [llms-full.txt](https://crossbrowdy.com/llms-full.txt)


# Source code files
- [CrossBrowdy.js](https://crossbrowdy.com/_html/_doc/api/CrossBrowdy.js.html) [\[raw\]](https://crossbrowdy.com/CrossBrowdy/CrossBrowdy.js)
- [CrossBase/CrossBase.js](https://crossbrowdy.com/_html/_doc/api/CrossBase_CrossBase.js.html) [\[raw\]](https://crossbrowdy.com/CrossBrowdy/CrossBase/CrossBase.js)
- [CrossBase/audiovisual/audio/CB_AudioDetector.js](https://crossbrowdy.com/_html/_doc/api/CrossBase_audiovisual_audio_CB_AudioDetector.js.html) [\[raw\]](https://crossbrowdy.com/CrossBrowdy/CrossBase/audiovisual/audio/CB_AudioDetector.js)
- [CrossBase/audiovisual/audio/CB_AudioFile_API_AAPI.js](https://crossbrowdy.com/_html/_doc/api/CrossBase_audiovisual_audio_CB_AudioFile_API_AAPI.js.html) [\[raw\]](https://crossbrowdy.com/CrossBrowdy/CrossBase/audiovisual/audio/CB_AudioFile_API_AAPI.js)
- [CrossBase/audiovisual/audio/CB_AudioFile_API_ACMP.js](https://crossbrowdy.com/_html/_doc/api/CrossBase_audiovisual_audio_CB_AudioFile_API_ACMP.js.html) [\[raw\]](https://crossbrowdy.com/CrossBrowdy/CrossBase/audiovisual/audio/CB_AudioFile_API_ACMP.js)
- [CrossBase/audiovisual/audio/CB_AudioFile_API_SM2.js](https://crossbrowdy.com/_html/_doc/api/CrossBase_audiovisual_audio_CB_AudioFile_API_SM2.js.html) [\[raw\]](https://crossbrowdy.com/CrossBrowdy/CrossBase/audiovisual/audio/CB_AudioFile_API_SM2.js)
- [CrossBase/audiovisual/audio/CB_AudioFile_API_WAAPI.js](https://crossbrowdy.com/_html/_doc/api/CrossBase_audiovisual_audio_CB_AudioFile_API_WAAPI.js.html) [\[raw\]](https://crossbrowdy.com/CrossBrowdy/CrossBase/audiovisual/audio/CB_AudioFile_API_WAAPI.js)
- [CrossBase/audiovisual/audio/CB_AudioFile.js](https://crossbrowdy.com/_html/_doc/api/CrossBase_audiovisual_audio_CB_AudioFile.js.html) [\[raw\]](https://crossbrowdy.com/CrossBrowdy/CrossBase/audiovisual/audio/CB_AudioFile.js)
- [CrossBase/audiovisual/audio/CB_AudioFileCache.js](https://crossbrowdy.com/_html/_doc/api/CrossBase_audiovisual_audio_CB_AudioFileCache.js.html) [\[raw\]](https://crossbrowdy.com/CrossBrowdy/CrossBase/audiovisual/audio/CB_AudioFileCache.js)
- [CrossBase/audiovisual/audio/CB_AudioFileSprites.js](https://crossbrowdy.com/_html/_doc/api/CrossBase_audiovisual_audio_CB_AudioFileSprites.js.html) [\[raw\]](https://crossbrowdy.com/CrossBrowdy/CrossBase/audiovisual/audio/CB_AudioFileSprites.js)
- [CrossBase/audiovisual/audio/CB_AudioFileSpritesPool.js](https://crossbrowdy.com/_html/_doc/api/CrossBase_audiovisual_audio_CB_AudioFileSpritesPool.js.html) [\[raw\]](https://crossbrowdy.com/CrossBrowdy/CrossBase/audiovisual/audio/CB_AudioFileSpritesPool.js)
- [CrossBase/audiovisual/audio/CB_Speaker.js](https://crossbrowdy.com/_html/_doc/api/CrossBase_audiovisual_audio_CB_Speaker.js.html) [\[raw\]](https://crossbrowdy.com/CrossBrowdy/CrossBase/audiovisual/audio/CB_Speaker.js)
- [CrossBase/audiovisual/image/CB_GraphicSprites.js](https://crossbrowdy.com/_html/_doc/api/CrossBase_audiovisual_image_CB_GraphicSprites.js.html) [\[raw\]](https://crossbrowdy.com/CrossBrowdy/CrossBase/audiovisual/image/CB_GraphicSprites.js)
- [CrossBase/audiovisual/image/CB_GraphicSpritesScene.js](https://crossbrowdy.com/_html/_doc/api/CrossBase_audiovisual_image_CB_GraphicSpritesScene.js.html) [\[raw\]](https://crossbrowdy.com/CrossBrowdy/CrossBase/audiovisual/image/CB_GraphicSpritesScene.js)
- [CrossBase/audiovisual/image/CB_Screen.js](https://crossbrowdy.com/_html/_doc/api/CrossBase_audiovisual_image_CB_Screen.js.html) [\[raw\]](https://crossbrowdy.com/CrossBrowdy/CrossBase/audiovisual/image/CB_Screen.js)
- [CrossBase/audiovisual/image/canvas/CB_Canvas.js](https://crossbrowdy.com/_html/_doc/api/CrossBase_audiovisual_image_canvas_CB_Canvas.js.html) [\[raw\]](https://crossbrowdy.com/CrossBrowdy/CrossBase/audiovisual/image/canvas/CB_Canvas.js)
- [CrossBase/device/CB_Device.js](https://crossbrowdy.com/_html/_doc/api/CrossBase_device_CB_Device.js.html) [\[raw\]](https://crossbrowdy.com/CrossBrowdy/CrossBase/device/CB_Device.js)
- [CrossBase/general/CB_Arrays.js](https://crossbrowdy.com/_html/_doc/api/CrossBase_general_CB_Arrays.js.html) [\[raw\]](https://crossbrowdy.com/CrossBrowdy/CrossBase/general/CB_Arrays.js)
- [CrossBase/general/CB_Client.js](https://crossbrowdy.com/_html/_doc/api/CrossBase_general_CB_Client.js.html) [\[raw\]](https://crossbrowdy.com/CrossBrowdy/CrossBase/general/CB_Client.js)
- [CrossBase/general/CB_Collisions.js](https://crossbrowdy.com/_html/_doc/api/CrossBase_general_CB_Collisions.js.html) [\[raw\]](https://crossbrowdy.com/CrossBrowdy/CrossBase/general/CB_Collisions.js)
- [CrossBase/general/CB_data.js](https://crossbrowdy.com/_html/_doc/api/CrossBase_general_CB_data.js.html) [\[raw\]](https://crossbrowdy.com/CrossBrowdy/CrossBase/general/CB_data.js)
- [CrossBase/general/CB_Elements.js](https://crossbrowdy.com/_html/_doc/api/CrossBase_general_CB_Elements.js.html) [\[raw\]](https://crossbrowdy.com/CrossBrowdy/CrossBase/general/CB_Elements.js)
- [CrossBase/general/CB_Events.js](https://crossbrowdy.com/_html/_doc/api/CrossBase_general_CB_Events.js.html) [\[raw\]](https://crossbrowdy.com/CrossBrowdy/CrossBase/general/CB_Events.js)
- [CrossBase/general/CB_others.js](https://crossbrowdy.com/_html/_doc/api/CrossBase_general_CB_others.js.html) [\[raw\]](https://crossbrowdy.com/CrossBrowdy/CrossBase/general/CB_others.js)
- [CrossBase/input/CB_Keyboard.js](https://crossbrowdy.com/_html/_doc/api/CrossBase_input_CB_Keyboard.js.html) [\[raw\]](https://crossbrowdy.com/CrossBrowdy/CrossBase/input/CB_Keyboard.js)
- [CrossBase/input/CB_Mouse.js](https://crossbrowdy.com/_html/_doc/api/CrossBase_input_CB_Mouse.js.html) [\[raw\]](https://crossbrowdy.com/CrossBrowdy/CrossBase/input/CB_Mouse.js)
- [CrossBase/input/CB_Pointer.js](https://crossbrowdy.com/_html/_doc/api/CrossBase_input_CB_Pointer.js.html) [\[raw\]](https://crossbrowdy.com/CrossBrowdy/CrossBase/input/CB_Pointer.js)
- [CrossBase/input/CB_Touch.js](https://crossbrowdy.com/_html/_doc/api/CrossBase_input_CB_Touch.js.html) [\[raw\]](https://crossbrowdy.com/CrossBrowdy/CrossBase/input/CB_Touch.js)
- [CrossBase/input/controllers/CB_Controllers_Proprietary_WII_U.js](https://crossbrowdy.com/_html/_doc/api/CrossBase_input_controllers_CB_Controllers_Proprietary_WII_U.js.html) [\[raw\]](https://crossbrowdy.com/CrossBrowdy/CrossBase/input/controllers/CB_Controllers_Proprietary_WII_U.js)
- [CrossBase/input/controllers/CB_Controllers_Proprietary_WII.js](https://crossbrowdy.com/_html/_doc/api/CrossBase_input_controllers_CB_Controllers_Proprietary_WII.js.html) [\[raw\]](https://crossbrowdy.com/CrossBrowdy/CrossBase/input/controllers/CB_Controllers_Proprietary_WII.js)
- [CrossBase/input/controllers/CB_Controllers.js](https://crossbrowdy.com/_html/_doc/api/CrossBase_input_controllers_CB_Controllers.js.html) [\[raw\]](https://crossbrowdy.com/CrossBrowdy/CrossBase/input/controllers/CB_Controllers.js)
- [CrossBase/net/CB_Net.js](https://crossbrowdy.com/_html/_doc/api/CrossBase_net_CB_Net.js.html) [\[raw\]](https://crossbrowdy.com/CrossBrowdy/CrossBase/net/CB_Net.js)
- [CrossBase/net/fetch/CB_Net_Fetch.js](https://crossbrowdy.com/_html/_doc/api/CrossBase_net_fetch_CB_Net_Fetch.js.html) [\[raw\]](https://crossbrowdy.com/CrossBrowdy/CrossBase/net/fetch/CB_Net_Fetch.js)
- [CrossBase/net/REST/CB_Net_REST.js](https://crossbrowdy.com/_html/_doc/api/CrossBase_net_REST_CB_Net_REST.js.html) [\[raw\]](https://crossbrowdy.com/CrossBrowdy/CrossBase/net/REST/CB_Net_REST.js)
- [CrossBase/net/sockets/CB_Net_Sockets.js](https://crossbrowdy.com/_html/_doc/api/CrossBase_net_sockets_CB_Net_Sockets.js.html) [\[raw\]](https://crossbrowdy.com/CrossBrowdy/CrossBase/net/sockets/CB_Net_Sockets.js)
- [CrossBase/net/XHR/CB_Net_XHR.js](https://crossbrowdy.com/_html/_doc/api/CrossBase_net_XHR_CB_Net_XHR.js.html) [\[raw\]](https://crossbrowdy.com/CrossBrowdy/CrossBase/net/XHR/CB_Net_XHR.js)