export interface Employee {
  id?: number;          // ✅ IndexedDB autoIncrement gives number
  id1:string;
  name: string;
  skills: string[];
  createdAt: number;
}
