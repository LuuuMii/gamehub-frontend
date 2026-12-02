import request from '@/utils/request'

export function sendSmsVerifyCode(phoneNumber) {
    return request.post('/sms/sendSmsCode',null,{
        params:{
            phoneNumber
        }
    })
}

export function checkSmsVerifyCode(phoneNumber,code){
    return request.post('/sms/checkSmsCode',null,{
        params:{
            phoneNumber,
            code
        }
    })
}