export default interface Board{
  id: number;
  name: string;
  type: 'voice' | 'text' | 'blank' | 'blob';
  viewable: string[];
  eighteenUp: boolean;
}
