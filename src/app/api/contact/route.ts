import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const body = await request.json();

        // Validation (Basic)
        if (!body.email || !body.name || !body.message) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        // Mock SendGrid / Resend Logic
        console.log("SENDING EMAIL VIA MOCK SERVICE:", body);

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 500));

        // Return success
        return NextResponse.json({
            success: true,
            message: 'Email sent successfully',
            caseId: Math.floor(Math.random() * 1000000)
        });

    } catch (error) {
        console.error("API Error:", error);
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 }
        );
    }
}
