/** 内联数字编辑器（meta.editCell 契约示例：props.value + emit commit/cancel）。
 *  Enter 提交新值、Esc/失焦取消；编辑组件根元素即单元格内的编辑控件。 */
import { defineComponent, h, ref } from "vue";

export const InlineNumberEditor = defineComponent({
  name: "InlineNumberEditor",
  props: { value: { type: null, required: true } },
  emits: ["commit", "cancel"],
  setup(props, { emit }) {
    const current = ref(String(props.value));
    return () =>
      h("input", {
        class: "h-7 w-full rounded-sm border bg-background px-2 text-sm outline-none",
        value: current.value,
        onInput: (event: Event) => {
          current.value = (event.target as HTMLInputElement).value;
        },
        onKeydown: (event: KeyboardEvent) => {
          event.stopPropagation();
          if (event.key === "Enter") emit("commit", current.value);
          if (event.key === "Escape") emit("cancel");
        },
        onBlur: () => emit("cancel"),
      });
  },
});
