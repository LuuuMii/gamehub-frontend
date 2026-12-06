import request from '@/utils/request'

export function voteArticle(dto) {
    return request.post('/user-article-vote/vote',dto)
}
