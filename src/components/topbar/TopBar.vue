<template>
  <div @mouseleave="openDropMenu=false">
    <header class="header">
      <div class="header_box">
        <img src="../../assets/logo.png" class="logo" alt="bing16">
        <span class="website-name">Bing16</span>
        <div class="flex-grow" />
        <div class="main_menu"
          :class="{'active':activeIndex===item.key}"
          v-if="props.backTo === ''"
          v-for="item in MENU_LIST"
          :index="item.key"
        >
          <router-link :to="`/${item.key}`"
          @click="handleSelect(item.key)">
          {{ item.name }}
          </router-link>
        </div>
        <div class="text_menu" v-if="props.backTo !== ''">
          <router-link :to="{ path: props.backTo }">返回</router-link>
        </div>
        <el-divider direction="vertical" class="split menu_line"/>
        <div class="text_menu text_menu_right" v-if="props.backTo !== ''">
          <router-link :to="{ path: props.backTo }" @click="close">关闭</router-link>
        </div>
        <div class="main_menu about"
          :class="{'active':activeIndex===INTRO}"
          v-if="props.backTo === ''"
          :index="INTRO">
          <router-link :to="`/${INTRO}`"
          @click="handleSelect(INTRO)">
            关于我
          </router-link>
        </div>
        <el-button aria-label="栏目菜单" :aria-expanded="openDropMenu" class="menu_button" v-if="props.backTo === ''"  @click="openDropMenu=!openDropMenu">
          <el-icon v-show="openDropMenu"><IconClose/></el-icon>
          <el-icon v-show="!openDropMenu"><IconMenu/></el-icon>
        </el-button>
      </div>
    </header>
    <div class="drop_down_menu_box"
      :class="{'open':openDropMenu}" :inert="!openDropMenu"
    >
      <div class="drop_down_menu_box_inner">
        <div class="main_menu"
          :class="{'active':activeIndex===item.key}"
          v-if="props.backTo === ''"
          v-for="item in MENU_LIST"
          :index="item.key"
        >
          <router-link :to="`/${item.key}`"
          @click="handleSelect(item.key)">
          {{ item.name }}
          </router-link>
        </div>
        <div class="main_menu"
          :class="{'active':activeIndex===INTRO}"
          v-if="props.backTo === ''"
          :index="INTRO">
          <router-link :to="`/${INTRO}`"
          @click="handleSelect(INTRO)">
            关于我
          </router-link>
        </div>
      </div>
    </div>
  </div>
  
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router';
import { MENU_LIST, INTRO, DEFAULT_MENU } from './config/Menu.js'
import {
  Menu as IconMenu,
  CaretTop as IconClose
} from '@element-plus/icons-vue'

const props = defineProps({
    backTo: {
      default: '',
      type: String,
    },
    default: {
      default: DEFAULT_MENU,
      type: String,
    }
});

const emit = defineEmits(["changeMenu"])
const activeIndex = ref(props.default)
const openDropMenu = ref(false)

const router = useRoute()
const handleSelect = (key: string) => {
  emit('changeMenu', key);
  activeIndex.value = key;
  openDropMenu.value = false;
}

const close = () => {
  window.close();
}
</script>

<style>
.header {
  position: absolute;
  padding: 16px var(--gutter);
  width: 100%;
  z-index: 1000;
  height: 76px;
  background: linear-gradient(to top, rgba(var(--color-background-num), 0.5), var(--color-background));
  backdrop-filter: blur(10px) saturate(1.8);
  -webkit-backdrop-filter: blur(10px) saturate(1.8);
}
.header a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: inherit;
  transition: color 200ms;
}
.header a:hover {
  color: var(--el-color-primary);
}
.header .menu_button.el-button {
  background: transparent;
  border: none;
  box-shadow: none;
  color: inherit;
  height: 40px;
  width: 40px;
  padding: 0;
  font-size: 18px;
  /* Align the painted 0.75em glyph while retaining the 40px touch target. */
  margin-inline-end: calc(0.375em - 20px);
  -webkit-tap-highlight-color: transparent;
}
.header .menu_button.el-button:hover,
.header .menu_button.el-button[aria-expanded="true"] { color: var(--accent); }
.header_box {
  display: flex;
  align-items: center;

  .website-name {
    position: relative;
    font-size: 19px;
    font-weight: 600;
    margin-left: 8px;
    margin-right: 15px;
  }
  .logo {
      position: relative;
      width: 36px;
    height: 36px;
  }
  .flex-grow {
    flex-grow: 1;
  }
  .main_menu {
    color: inherit;
    width: 6em;
    padding-bottom: 0;
    text-align: center;
  }
  .text_menu {
    color: inherit;
    width: 4em;
    padding-bottom: 0;
    text-align: center;
  }
  .text_menu_right {
    width: 3em;
    text-align: right;
  }
  .about {
    width: 5em;
  }
  .active {
    color: var(--el-color-primary);
    border-bottom: 2px solid var(--el-color-primary);
  }

  @media (min-width: 993px) {
    .menu_button {
      display: none;
    }
  }

  @media (max-width: 992px) {
    .main_menu {
      display: none;
    }
    .split {
      display: none;
    }
  }
}
.drop_down_menu_box {
  display: none;
  position: absolute;
  z-index: 1001;
  top: 70px;
  right: var(--gutter);
  width: 10em;
  text-align: left;
  overflow: hidden;
  height: 0;
  transition: height .2s cubic-bezier(0.175, 0.885, 0.32, 1.05);
  background: var(--surface);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  padding: 6px 0;
  border-radius: var(--radius-panel);
  box-shadow: var(--shadow-panel);
  border: 1px solid var(--line);

  .drop_down_menu_box_inner {
    padding: 0.5rem;
  }

  .main_menu {
    position: relative;
    padding: 0.3rem 1em;
  }
  .active {
    color: var(--el-color-primary);
  }
}

.drop_down_menu_box.open  {
  height: 252px;
  max-height: calc(100dvh - 80px);
  overflow-y: auto;
  padding: 6px 0;
  border-width: 1px;
}

.drop_down_menu_box:not(.open) {
  padding: 0;
  border-width: 0;
}

.drop_down_menu_box_inner .main_menu {
  padding: 0;}

.drop_down_menu_box_inner .main_menu a {
  display: block;
  padding: 0.3rem 1em;
  line-height: 44px;
  padding-block: 0;
  color: inherit;
  border-radius: var(--radius-control);
  transition: background 200ms ease, transform 150ms ease;
  transform: translateX(0);
}

.drop_down_menu_box_inner .main_menu:hover {
  background: var(--tint);
  transform: translateX(2px);
}

.drop_down_menu_box_inner .main_menu:hover a {
  color: var(--accent);
}

@media (max-width: 992px) {
  .drop_down_menu_box {
    display: block;
  }
}
</style>
