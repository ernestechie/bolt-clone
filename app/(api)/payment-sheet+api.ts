import stripe from "stripe";

const stripeProvider = new stripe(process.env.STRIPE_SECRET_KEY!);
const publishableKey = process.env.EXPO_PUBLIC_STRIPE_PUPLISHABLE_KEY!;

export async function POST(request: Request) {
  console.log("payment-sheet");
  try {
    // Use an existing Customer ID if this is a returning customer.
    // const customer = await stripeProvider.customers.create(stripeAccount: '{{CONNECTED_ACCOUNT_ID}}');

    // const customerSession = await stripeProvider.customerSessions.create({
    //   customer: customer.id,
    //   components: {
    //     mobile_payment_element: {
    //       enabled: true,
    //       features: {
    //         payment_method_save: 'enabled',
    //         payment_method_redisplay: 'enabled',
    //         payment_method_remove: 'enabled'
    //       }
    //     },
    //   },
    // });

    // const paymentIntent = await stripeProvider.paymentIntents.create({
    //   amount: 1099,
    //   currency: 'ngn', // TODO, user's currency
    //   customer: customer.id,
    //   // In the latest version of the API, specifying the `automatic_payment_methods` parameter
    //   // is optional because Stripe enables its functionality by default.
    //   automatic_payment_methods: {
    //     enabled: true,
    //   },
    // });

    // return new Response(
    //   JSON.stringify({
    //     // paymentIntent: ,
    //     // customerSessionClientSecret: customerSession.client_secret,
    //     // customer: customer.id,
    //     // publishableKey,
    //     paymentIntent: null,
    //     customerSessionClientSecret: null,
    //     customer: null,
    //     publishableKey,
    //   }),
    //   {
    //     status: 201,
    //     statusText: "Stripe user created successfully",
    //   },
    // );
    return Response.json({
      status: 201,
      data: {
        paymentIntent: null,
        customerSessionClientSecret: null,
        customer: null,
        publishableKey,
      },
    });
  } catch (err) {
    console.error("payment-sheet_error", err);
    return Response.json({
      status: 500,
      error: err,
    });
  }
}
