import request from '@/utils/request'

export function syncUserFollowRecord(followeeId) {
    return request.post("/user-follow-record/syncUserFollowRecord",null,{
        params:{
            followeeId
        }
    })
}

export function getUserFollowRecord(followerId,followeeId) {
    return request.get(`/user-follow-record/getUserFollowRecord/${followerId}/${followeeId}`)
}
