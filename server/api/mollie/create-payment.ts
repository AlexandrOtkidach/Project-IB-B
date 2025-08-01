import { createMollieClient } from '@mollie/api-client';
import { defineEventHandler, readBody } from 'h3';

const config = useRuntimeConfig();
const mollieClient = createMollieClient({ apiKey: config.mollieApiKey });

export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  try {
    const payment = await mollieClient.payments.create({
      ...body,
    });

    return payment.getCheckoutUrl();
  } catch (error) {
    console.error('Mollie error:', error);
    return { error: (error as Error).message };
  }
});
