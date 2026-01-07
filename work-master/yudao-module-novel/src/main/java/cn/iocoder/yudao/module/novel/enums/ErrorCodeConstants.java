package cn.iocoder.yudao.module.novel.enums;

import cn.iocoder.yudao.framework.common.exception.ErrorCode;

/**
 * Novel 错误码枚举类
 *
 * novel 系统，使用 1-015-000-000 段
 */
public interface ErrorCodeConstants {

    // ========== 小说项目 1-015-000-000 ==========
    ErrorCode PROJECT_NOT_EXISTS = new ErrorCode(1_015_000_000, "小说项目不存在");

    // ========== 角色动力学 1-015-001-000 ==========
    ErrorCode CHARACTER_NOT_EXISTS = new ErrorCode(1_015_001_000, "角色动力学不存在");

    // ========== 角色状态 1-015-002-000 ==========
    ErrorCode CHARACTER_STATUS_NOT_EXISTS = new ErrorCode(1_015_002_000, "角色状态不存在");

    // ========== 核心DNA 1-015-003-000 ==========
    ErrorCode DNA_NOT_EXISTS = new ErrorCode(1_015_003_000, "核心DNA不存在");

    // ========== 全局摘要 1-015-004-000 ==========
    ErrorCode GLOBAL_SUMMARY_NOT_EXISTS = new ErrorCode(1_015_004_000, "全局摘要不存在");

    // ========== 情节架构 1-015-005-000 ==========
    ErrorCode PLOT_NOT_EXISTS = new ErrorCode(1_015_005_000, "情节架构不存在");

    // ========== 审阅修改 1-015-006-000 ==========
    ErrorCode REVIEW_NOT_EXISTS = new ErrorCode(1_015_006_000, "审阅修改不存在");

    // ========== 章节摘要 1-015-007-000 ==========
    ErrorCode SUMMARY_NOT_EXISTS = new ErrorCode(1_015_007_000, "章节摘要不存在");

    // ========== 世界观 1-015-008-000 ==========
    ErrorCode WORLD_NOT_EXISTS = new ErrorCode(1_015_008_000, "世界观不存在");

    // ========== 章节蓝图 1-015-009-000 ==========
    ErrorCode BLUEPRINT_NOT_EXISTS = new ErrorCode(1_015_009_000, "章节蓝图不存在");

    // ========== 章节 1-015-010-000 ==========
    ErrorCode CHAPTER_NOT_EXISTS = new ErrorCode(1_015_010_000, "章节不存在");

        // ========== 其他错误 1-015-011-000 ==========
    ErrorCode UNSUPPORTED_ELEMENT_TYPE = new ErrorCode(1_015_011_000, "不支持的元素类型");

}