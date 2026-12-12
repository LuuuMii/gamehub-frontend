import request from '@/utils/request'

export function getArticleCommentByArticleId(articleId) {
    return request.get(`/article-comment/getArticleCommentByArticleId/${articleId}`)
}

export function addArticleComment(data) {
    return request.post('/article-comment/addArticleComment',data)
}

export function getArticleCommentList(articleId,pageNum,pageSize){
    return request.get('/article-comment/articleComment/list',{
        params:{
            articleId,
            pageNum,
            pageSize
        }
    })
}

export function getArticleReplies(parentId,pageNum,pageSize){
    return request.get("/article-comment/articleComment/replies",{
        params:{
            parentId,
            pageNum,
            pageSize
        }
    })
}