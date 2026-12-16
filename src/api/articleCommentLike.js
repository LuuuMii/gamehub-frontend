import request from '@/utils/request'

export function toggleCommentLike(commentId) {
    return request.post(`/article-comment-like/toggleCommentLike/${commentId}`)
}