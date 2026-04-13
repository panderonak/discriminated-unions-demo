type Payment =
	| { paymentStatus: "initiated" }
	| { paymentStatus: "processing"; attempts: number }
	| { paymentStatus: "failed"; reason: string }
	| { paymentStatus: "succeeded"; transactionId: number };

function processPayment(payment: Payment) {
	switch (payment.paymentStatus) {
		case "initiated":
			console.log("Your payment has been initiated.");
			break;

		case "processing":
			console.log(
				`Processing your payment (attempt ${payment.attempts + 1})...`,
			);
			break;

		case "failed":
			console.log(`Payment failed: ${payment.reason}. Please try again.`);
			break;

		case "succeeded":
			console.log(
				`Payment successful! Transaction ID: ${payment.transactionId}.`,
			);
			break;

		default:
			console.log("Unknown payment status.");
	}
}

processPayment({ paymentStatus: "initiated" });

processPayment({ paymentStatus: "processing", attempts: 1 });

processPayment({
	paymentStatus: "failed",
	reason: "Insufficient balance",
});

processPayment({
	paymentStatus: "succeeded",
	transactionId: 696969,
});
