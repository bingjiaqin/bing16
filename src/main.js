import './assets/main.css';

import { createApp } from 'vue';
import App from './App.vue';
import * as ElementPlusIconsVue from '@element-plus/icons-vue';

import vhCheck from "vh-check";
vhCheck();

import VueMarkdownEditor from '@kangc/v-md-editor';
import '@kangc/v-md-editor/lib/style/base-editor.css';
import vuepressTheme from '@kangc/v-md-editor/lib/theme/vuepress.js';
import '@kangc/v-md-editor/lib/theme/style/vuepress.css';
import Prism from 'prismjs';

VueMarkdownEditor.use(vuepressTheme, {
    Prism,
});

// Set loading hints before the Markdown preview creates its image elements.
VueMarkdownEditor.xss.extend({ whiteList: { img: ['loading', 'decoding'] } });
VueMarkdownEditor.vMdParser.extendMarkdown(md => {
    const renderImage = md.renderer.rules.image;
    md.renderer.rules.image = (tokens, index, ...args) => {
        tokens[index].attrSet('loading', 'lazy');
        tokens[index].attrSet('decoding', 'async');
        return renderImage(tokens, index, ...args);
    };
});

const app = createApp(App)

import router from './router/index'
app.use(router)
import './styles/element/index.scss';
import './styles/theme.scss';

app.mount('#app')
app.use(VueMarkdownEditor);
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
}