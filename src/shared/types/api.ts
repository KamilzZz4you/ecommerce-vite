export type ApiListResponse<T> = {
  data: T[];
  meta?: {
    page: number;
    limit: number;
    total: number;
  };
};

export type ApiDetailResponse<T> = {
  data: T;
};

