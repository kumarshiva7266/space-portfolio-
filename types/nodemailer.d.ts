declare module 'nodemailer' {
  export function createTransport(transporter: any, defaults?: any): any;
  export function createTestAccount(callback: (err: Error | null, account: any) => void): Promise<any>;
  export function getTestMessageUrl(info: any): string;
}
