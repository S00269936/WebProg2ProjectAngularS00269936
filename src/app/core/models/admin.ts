export interface Admin {
    _id?: string;
    name: string;
    email: string;
  }
  
  export interface RegisterAdminDto {
    name: string;
    email: string;
    password: string;
  }
  
  export interface LoginAdminDto {
    email: string;
    password: string;
  }