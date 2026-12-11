export interface ContactFormPayload {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  acceptPrivacy: boolean;
  website?: string;
  submittedAt?: number;
}

export interface OrderRequestItemInput {
  productId: string;
  formatId: string;
  quantity: number;
}

export interface OrderRequestPayload {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  deliveryMethod: "entrega-domicilio" | "recogida-punto";
  deliveryAddress?: string;
  notes?: string;
  acceptConditions: boolean;
  items: OrderRequestItemInput[];
  website?: string;
  submittedAt?: number;
}

export interface ApiActionResponse<T = undefined> {
  ok: boolean;
  message: string;
  code?: string;
  data?: T;
  fieldErrors?: Record<string, string[]>;
}
