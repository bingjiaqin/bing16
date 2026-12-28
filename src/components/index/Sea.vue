<script setup>
import { vNearImage } from '@/utils/nearImage';
import { site, onImageError } from '@/config/site';
import {ref,nextTick} from "vue";
import {isMobile} from "@/utils/MobileUtils";

const mobile = isMobile()
const picList = [
  site.images + "/i/2024/06/01/665abd0ef0dcb.jpg",
  site.images + "/i/2024/06/01/665abd11e282a.jpg",
  site.images + "/i/2024/06/01/665abd1bb0f88.jpg",
  site.images + "/i/2024/06/01/665abd1a50092.jpg",
  site.images + "/i/2024/06/01/665abd21e1547.jpg",
  site.images + "/i/2024/06/01/665abd28b9e22.jpg"
];
const picThumbnailList = [
  site.images + "/i/2024/06/01/665abd0ef0dcb.jpg",
  site.images + "/thumbnails/5dbeb5dfe21c50cabc07e3bcd860a806.png",
  site.images + "/thumbnails/71d9a92a812251014ddad67a015b08d7.png",
  site.images + "/thumbnails/5dd2e19a54ed744a5ef21d6ce3e2e1e2.png",
  site.images + "/thumbnails/3828e43ea4f7d5a027fe7a38fd4216ce.png",
  site.images + "/thumbnails/230e369b1b029afe0de0e81d03403987.png"
];
const index = ref(0);
const showViewer = ref(false);

const view = (idx) => {
  index.value = idx;
  showViewer.value = true;
  setViverOnError();
}

defineProps({
  bgColor:{
    type: String,
    default: ''
  },
  color:{
    type: String,
    default: ''
  }
})

const setViverOnError = () => {
  nextTick(() => {
    const elements = document.querySelectorAll('.el-image-viewer__img');
    elements.forEach(element => {
      element.onerror = onImageError;
    });
  });
};
</script>

<template>
  <el-row class="sea"
   :style="{ 'background-color': bgColor, color: color }"
   :class="{mobile:mobile, notMobile:!mobile}">
    <el-col :sm="2" :md="1">
    </el-col>
    <el-col :sm="20" :md="12">
      <div class="pic">
        <img
            :class="{smallPic: index !== 0, mainPic: index === 0}"
            v-for="(pic, index) in picThumbnailList"
            @click="view(index)"
            v-near-image="pic"
            :key="pic"
            decoding="async"
            @error="onImageError"
            loading="lazy"/>
        <el-image-viewer
            hide-on-click-modal
            teleported
            v-if="showViewer"
            :url-list="picList"
            :initial-index="index"
            @close="showViewer=false"
        >
        </el-image-viewer>
      </div>
    </el-col>
    <el-col :sm="2" :md="0">
    </el-col>
    <el-col :sm="2" :md="1">
    </el-col>
    <el-col :sm="20" :md="10">
      <div class="text"
       :class="{mobile:mobile, notMobile:!mobile}">
        <h1>旅途 · 在人间</h1>
        <i>2022.Q3</i>
        <div>我们决定来一场说走就走的旅行，</div>
        <div>在人间边界处，找到一所面朝大海的房子。</div>
        <div>在惠州的双月湾，</div>
        <div>我们看着海水和沙滩，</div>
        <div>听着潮起潮落，</div>
        <div>迎来第二天日出的失败。</div>
      </div>
    </el-col>
    <el-col :sm="2" :md="0">
    </el-col>
  </el-row>
</template>

<style scoped>
.sea {
  width: 100%;
  text-align: center;

  padding: 50px var(--home-gutter);
}
.pic {
  position: relative;
  width: 100%;
  top:calc(50%);
  transform: translateY(-50%);
}
.mainPic {
  aspect-ratio: auto 3 / 2;
  width: 100%;
}
.smallPic {
  width: calc(100%/5);
  aspect-ratio: 3 / 2;
}
.text {
  text-align: left;
  position: relative;
  top:calc(50%);
  transform: translateY(-50%);

  &.mobile {
    padding: 30px 0;
  }
  &.notMobile {
    padding: 60px 0;
  }
}
h1 {
  padding-bottom: 10px;
}
div {
  padding-top: 10px;
}
</style>