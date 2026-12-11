"""demo 组件示例模块声明

纯前端演示模块：零业务表、零业务端点、零权限码。页面数据来自前端 mock 层，
本声明仅向 iam 菜单体系注册「组件示例」三级菜单树（1 一级 + 5 分组 + 16 叶子）。
"""

from collections.abc import Callable

from framework.database import create_module_base
from framework.module.definition import MenuDef, ModuleDefinition


# demo 无业务表；声明空 Base 以满足模块契约（迁移校验器将创建空的 demo schema）
Base = create_module_base(schema="demo")


class DemoModule:
    """demo 模块描述符"""

    @property
    def name(self) -> str:
        return "demo"

    @property
    def schema(self) -> str:
        return "demo"

    @property
    def dependencies(self) -> list[str]:
        # 菜单与权限码经 iam 体系下发，租户上下文来自 tenant 体系
        return ["tenant", "iam"]

    def get_base(self) -> type:
        return Base

    def get_routers(self) -> list[tuple]:
        return []

    def get_middlewares(self) -> list[type]:
        return []

    def get_lifespan_hooks(self) -> list[Callable]:
        return []

    def get_seeds(self) -> dict[str, Callable]:
        return {}

    def get_task_setup(self) -> tuple | None:
        return None

    def get_listener_setup(self) -> tuple | None:
        return None

    def get_module_definition(self) -> ModuleDefinition:
        return ModuleDefinition(
            code="demo",
            name="组件示例",
            description="UI 范式与通用组件的可运行样板间（纯前端 mock）",
            icon="LayoutGrid",
            version="1.0.0",
            is_need=False,
            sort_order=900,
            menus=self._build_menus(),
        )

    def _build_menus(self) -> list[MenuDef]:
        def leaf(code: str, name: str, path: str, parent: str, sort: int) -> MenuDef:
            return MenuDef(code=code, name=name, path=path, parent_code=parent, sort_order=sort)

        return [
            # 一级菜单
            MenuDef(
                code="demo.module",
                name="组件示例",
                path="/demo/basics",
                icon="LayoutGrid",
                sort_order=900,
            ),
            # ── 组件总览 ──
            MenuDef(
                code="demo.overview",
                name="组件总览",
                path="/demo/basics",
                parent_code="demo.module",
                sort_order=10,
            ),
            leaf("demo.overview.basics", "基础控件与徽标", "/demo/basics", "demo.overview", 11),
            leaf(
                "demo.overview.form-controls",
                "表单控件与宽度对照",
                "/demo/form-controls",
                "demo.overview",
                12,
            ),
            leaf("demo.overview.feedback", "反馈与浮层", "/demo/feedback", "demo.overview", 13),
            # ── 列表与表格 ──
            MenuDef(
                code="demo.tables",
                name="列表与表格",
                path="/demo/list",
                parent_code="demo.module",
                sort_order=20,
            ),
            leaf("demo.tables.list", "查询列表页", "/demo/list", "demo.tables", 21),
            leaf("demo.tables.tree-table", "左树右表", "/demo/tree-table", "demo.tables", 22),
            leaf("demo.tables.list-detail", "左列表右表", "/demo/list-detail", "demo.tables", 23),
            # ── 详情与工作台 ──
            MenuDef(
                code="demo.detail",
                name="详情与工作台",
                path="/demo/detail",
                parent_code="demo.module",
                sort_order=30,
            ),
            leaf("demo.detail.nav", "详情页与侧滑", "/demo/detail", "demo.detail", 31),
            leaf("demo.detail.workspace", "资源工作台", "/demo/workspace", "demo.detail", 32),
            leaf("demo.detail.dashboard", "仪表盘", "/demo/dashboard", "demo.detail", 33),
            # ── 表单范式 ──
            MenuDef(
                code="demo.forms",
                name="表单范式",
                path="/demo/modal-form",
                parent_code="demo.module",
                sort_order=40,
            ),
            leaf("demo.forms.modal-form", "弹窗表单", "/demo/modal-form", "demo.forms", 41),
            leaf("demo.forms.wizard-dialog", "页签与分步弹窗", "/demo/wizard-dialog", "demo.forms", 42),
            leaf("demo.forms.wizard-page", "页面级向导", "/demo/wizard-page", "demo.forms", 43),
            leaf("demo.forms.settings", "设置页与动态表单", "/demo/settings", "demo.forms", 44),
            # ── 专项能力 ──
            MenuDef(
                code="demo.special",
                name="专项能力",
                path="/demo/pickers",
                parent_code="demo.module",
                sort_order=50,
            ),
            leaf("demo.special.pickers", "文档选择器", "/demo/pickers", "demo.special", 51),
            leaf(
                "demo.special.upload-preview",
                "上传预览与编辑器",
                "/demo/upload-preview",
                "demo.special",
                52,
            ),
            leaf("demo.special.market", "分类导航市场页", "/demo/market", "demo.special", 53),
        ]
