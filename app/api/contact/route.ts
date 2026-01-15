import { NextResponse } from 'next/server';
import { z } from 'zod';

const formSchema = z.object({
    name: z.string().min(2),
    email: z.string().email(),
    message: z.string().min(10),
});

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { name, email, message } = formSchema.parse(body);

        // TODO: Integrate with SendGrid, Resend, or Nodemailer here
        console.log(`[Email Notification] New Inquiry from ${name} (${email}): ${message}`);

        // Example DB insertion (once DB is connected)
        // await prisma.inquiry.create({ data: { name, email, message } });

        return NextResponse.json(
            { message: "Inquiry received successfully!" },
            { status: 200 }
        );
    } catch (error) {
        return NextResponse.json(
            { message: "Invalid request data", error },
            { status: 400 }
        );
    }
}
