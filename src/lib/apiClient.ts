import axios, {
    AxiosInstance,
    AxiosRequestConfig,
    AxiosResponse,
    InternalAxiosRequestConfig,
    AxiosError,
} from "axios";

// 1. Create Base Axios Instance (Client)
export const apiClient: AxiosInstance = axios.create({
    baseURL: "/api",
    headers: {
        "Content-Type": "application/json",
    },
    timeout: 15000,
});

// 2. Request Interceptor (Chèn token, chỉnh sửa request trước khi gọi)
apiClient.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        // Nếu dùng localStorage/sessionStorage để lưu token, có thể get ở đây:
        // const token = localStorage.getItem("accessToken");
        // if (token && config.headers) {
        //   config.headers.Authorization = `Bearer ${token}`;
        // }
        return config;
    },
    (error: AxiosError) => {
        return Promise.reject(error);
    }
);

// 3. Response Interceptor (Xử lý response trả về, refresh token nếu lỗi 401)
apiClient.interceptors.response.use(
    (response: AxiosResponse) => {
        return response.data; // Trả về data luôn cho ngắn gọn ở nơi gọi
    },
    async (error: AxiosError) => {
        // const originalRequest = error.config;
        if (error.response?.status === 401) {
            // Xử lý logic refresh token hoặc logout tại đây nếu hết hạn session
            // console.log("Token expired or unauthorized!");
        }
        // Trả về error response data hoặc error chung
        return Promise.reject(error.response?.data || error.message);
    }
);

/* =========================================================================
   4. BASE REPOSITORY FRONTEND
   Dành cho việc CRUD chuẩn RESTful (thường baseUrl mapping /api/... )
========================================================================= */

export class BaseApiService<T> {
    protected resourceInfo: string;

    constructor(resourceInfo: string) {
        this.resourceInfo = resourceInfo;
    }

    // GET All (hỗ trợ params search, filter, pagination...)
    public async getAll(params?: AxiosRequestConfig["params"]): Promise<T[]> {
        return apiClient.get(`/${this.resourceInfo}`, { params });
    }

    // GET By ID
    public async getById(id: string | number): Promise<T> {
        return apiClient.get(`/${this.resourceInfo}/${id}`);
    }

    // POST (Create)
    public async create<D = Partial<T>>(data: D): Promise<T> {
        return apiClient.post(`/${this.resourceInfo}`, data);
    }

    // PUT (Update full)
    public async update<D = Partial<T>>(id: string | number, data: D): Promise<T> {
        return apiClient.put(`/${this.resourceInfo}/${id}`, data);
    }

    // PATCH (Update partial)
    public async patch<D = Partial<T>>(id: string | number, data: D): Promise<T> {
        return apiClient.patch(`/${this.resourceInfo}/${id}`, data);
    }

    // DELETE
    public async delete(id: string | number): Promise<any> {
        return apiClient.delete(`/${this.resourceInfo}/${id}`);
    }
}
