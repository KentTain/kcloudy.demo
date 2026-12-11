<script setup lang="ts">
/**
 * 上传预览与编辑器（demo 演示页）：FileDropzone/usePlatformUpload/LibraryFilePickerDialog/
 * FilePreview 分格式 + CodeMirror/Markdown 编辑器。上传走平台两步上传第一步（原生行为）。
 *
 * 页面范例：common upload/file-preview 陈列页。改结构请同步 docs/components/common-upload.md、
 * common-file-preview.md 与 docs/features/demo/。
 */
import { ref } from "vue";

import LibraryFilePickerDialog from "@/components/common/upload/LibraryFilePickerDialog.vue";

import { Button, CodeMirrorEditor, FileDropzone, FilePreview, MarkdownEditor } from "@/components";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import DemoSection from "@/demo/components/DemoSection.vue";
import AppPage from "@/framework/layouts/components/AppPage.vue";
import { usePlatformUpload } from "@/components/common/upload/usePlatformUpload";

const dropzoneFile = ref<File | null>(null);
const compactFile = ref<File | null>(null);

/* 两步上传第一步演示（真实端点；不落库建档） */
const { upload, uploading, error, rawFile } = usePlatformUpload();

async function handleUpload(file: File) {
  dropzoneFile.value = file;
  await upload(file);
}

const pickerOpen = ref(false);
const pickedFromLibrary = ref("");

/* FilePreview：loader 返回 Blob 或字符串 */
const textLoader = () => Promise.resolve("FilePreview 文本内容样例：\n分格式分发渲染（txt/log/csv/md）。\n第三行样例。");
const imageLoader = () =>
  Promise.resolve(
    "data:image/svg+xml;base64," +
      btoa('<svg xmlns="http://www.w3.org/2000/svg" width="240" height="120"><rect width="240" height="120" fill="#e8f0fe"/><text x="120" y="65" text-anchor="middle" font-size="16" fill="#1a56db">DEMO IMAGE</text></svg>')
  );
const unsupportedLoader = () => Promise.reject(new Error("模拟不支持格式"));
const reloadKey = ref(0);

const codeValue = ref('{\n  "demo": "CodeMirrorEditor 样例",\n  "editable": true\n}');
const markdownValue = ref("# MarkdownEditor 样例\n\n所见即所得编辑（Vditor IR），失焦块源码、焦点块渲染。");
</script>

<template>
    <div class="h-full min-h-0 overflow-y-auto">
  <AppPage
    description="统一文件能力：FileDropzone 两形态、两步上传第一步、FilePreview 分格式三态、代码与富文本编辑器。"
    title="上传预览与编辑器">
    <DemoSection description="拖放区与 compact 按钮两形态；accept 扩名+MIME 预检、大小上限、toast 错误提示。" title="上传区">
      <div class="grid max-w-3xl grid-cols-1 gap-4 md:grid-cols-2">
        <Card>
          <CardHeader><CardTitle class="text-sm">拖放区形态（accept 预检）</CardTitle></CardHeader>
          <CardContent class="flex flex-col gap-2">
            <FileDropzone
              v-model="dropzoneFile"
              accept=".txt,.md,.pdf"
              :max-size-bytes="10 * 1024 * 1024"
              hint="支持 .txt/.md/.pdf，≤10MB"
              toast-error
              @update:model-value="handleUpload"
            />
            <span v-if="error" class="text-destructive text-xs">上传失败：{{ error }}（rawFile 保留重试）</span>
            <span v-else-if="uploading" class="text-muted-foreground text-xs">上传中…</span>
            <span v-else-if="dropzoneFile" class="text-muted-foreground text-xs">已上传：{{ rawFile?.name ?? dropzoneFile.name }}</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle class="text-sm">compact 按钮形态 + 库内选文件</CardTitle></CardHeader>
          <CardContent class="flex flex-wrap items-center gap-2">
            <FileDropzone v-model="compactFile" accept=".txt,.md" compact label="选择文件" />
            <Button variant="outline" @click="pickerOpen = true">从文档库选择</Button>
            <span class="text-muted-foreground text-xs">{{ compactFile?.name || pickedFromLibrary || "未选择" }}</span>
          </CardContent>
        </Card>
      </div>
    </DemoSection>

    <DemoSection description="FilePreview 按扩展名/MIME 分发；加载/失败可重试/不支持三态。" title="预览区">
      <div class="grid max-w-4xl grid-cols-1 gap-4 md:grid-cols-3">
        <Card>
          <CardHeader><CardTitle class="text-sm">文本预览</CardTitle></CardHeader>
          <CardContent>
            <FilePreview name="sample.txt" :loader="textLoader" mime-type="text/plain" class="max-h-48" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle class="text-sm">图片预览</CardTitle></CardHeader>
          <CardContent class="flex flex-col gap-2">
            <FilePreview name="demo.svg" :loader="imageLoader" mime-type="image/svg+xml" class="max-h-48" />
            <Button size="sm" variant="outline" @click="reloadKey++">重载（reloadKey）</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle class="text-sm">不支持格式降级</CardTitle></CardHeader>
          <CardContent>
            <FilePreview name="demo.xyz" :loader="unsupportedLoader" mime-type="application/octet-stream" class="max-h-48" />
          </CardContent>
        </Card>
      </div>
    </DemoSection>

    <DemoSection description="CodeMirrorEditor（JSON 编辑+复制）与 MarkdownEditor（Vditor IR 所见即所得）。" title="编辑器区">
      <div class="grid max-w-4xl grid-cols-1 gap-4 md:grid-cols-2">
        <Card>
          <CardHeader><CardTitle class="text-sm">CodeMirrorEditor</CardTitle></CardHeader>
          <CardContent>
            <CodeMirrorEditor v-model="codeValue" language="json" :show-copy="true" :height="180" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle class="text-sm">MarkdownEditor</CardTitle></CardHeader>
          <CardContent>
            <MarkdownEditor v-model="markdownValue" :height="180" />
          </CardContent>
        </Card>
      </div>
    </DemoSection>

    <!-- 库内选文件弹窗（真实接口；无库时组件原生空态） -->
    <LibraryFilePickerDialog v-model="pickerOpen" accept=".txt,.md" />
  </AppPage>
  </div>
</template>
