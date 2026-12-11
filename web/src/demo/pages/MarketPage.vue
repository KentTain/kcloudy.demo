<script setup lang="ts">
/**
 * 分类导航市场页（demo 演示页，数据为模块内 mock）。
 *
 * 页面范例：「市场与卡片网格」主范例（ui-category-nav-bar）。
 * 改结构请同步 .claude/skills/ui-category-nav-bar/ 与 docs/features/demo/。
 */
import { computed, ref } from "vue";

import { Badge, Button } from "@/components";
import MarketCategoryNav from "@/components/common/tool-market/MarketCategoryNav.vue";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import DemoSection from "@/demo/components/DemoSection.vue";
import { demoCategories, demoTemplateCards, type DemoTemplateCard } from "@/demo/mock/data";
import AppPage from "@/framework/layouts/components/AppPage.vue";
import { notifySuccess } from "@/framework/utils/feedback";

const activeCategory = ref("all");

const filteredCards = computed(() =>
  activeCategory.value === "all"
    ? demoTemplateCards
    : demoTemplateCards.filter((card) => card.category === activeCategory.value)
);

function categoryLabel(key: string): string {
  return demoCategories.find((item) => item.key === key)?.label ?? key;
}

function install(card: DemoTemplateCard) {
  notifySuccess(`「${card.name}」已加入安装队列（mock）`);
}
</script>

<template>
    <div class="h-full min-h-0 overflow-y-auto">
  <AppPage description="受控分类导航 + 卡片网格联动；「全部」语义 + 横向溢出滚动按钮，市场类页面照此页写。" title="分类导航市场页">
    <DemoSection description="切换分类受控选中并过滤网格；溢出时出现左右滚动按钮与渐变遮罩。" spec="ui-category-nav-bar" title="分类导航条与卡片网格">
      <div class="flex min-h-0 flex-1 flex-col gap-4">
        <MarketCategoryNav v-model="activeCategory" :categories="demoCategories" data-testid="demo-market-nav" />

        <div v-if="filteredCards.length > 0" class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <Card v-for="card in filteredCards" :key="card.id" class="flex flex-col">
            <CardHeader>
              <div class="flex items-start justify-between gap-2">
                <CardTitle class="text-sm">{{ card.name }}</CardTitle>
                <Badge variant="outline">{{ categoryLabel(card.category) }}</Badge>
              </div>
            </CardHeader>
            <CardContent class="flex min-h-0 flex-1 flex-col justify-between gap-3">
              <p class="text-muted-foreground line-clamp-2 text-xs">{{ card.description }}</p>
              <div class="flex items-center justify-between">
                <span class="text-muted-foreground text-xs">{{ card.downloads }} 次安装</span>
                <Button size="sm" variant="outline" @click="install(card)">安装</Button>
              </div>
            </CardContent>
          </Card>
        </div>
        <div v-else class="text-muted-foreground flex h-40 items-center justify-center rounded-md border text-sm">
          该分类暂无模板（空态卡，不隐藏网格区）
        </div>
      </div>
    </DemoSection>
  </AppPage>
  </div>
</template>
