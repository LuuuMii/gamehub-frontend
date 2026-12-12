import store from "@/store";

// 清除本地用户信息
export function clearUserInfo(){
    // 清除 localStorage 中的数据
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("username");
    localStorage.removeItem("avatar");

    // 清除 sessionStorage 中的临时信息
    sessionStorage.removeItem("redirectPath");

    store.commit("clearUserInfo")
}