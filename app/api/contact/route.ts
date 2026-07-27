import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, projectType, budget, message } = body;

    // Server-side input validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { message: 'Name, email, and message are required fields.' },
        { status: 400 }
      );
    }

    // -------------------------------------------------------------
    // TODO: Connect your professional email service (Resend, Nodemailer, etc.)
    //
    // Example using Resend:
    //
    // import { Resend } from 'resend';
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // 
    // await resend.emails.send({
    //   from: 'WaveX Studio <onboarding@resend.dev>',
    //   to: '{{CONTACT_EMAIL}}', // Swap with your actual address
    //   subject: `WaveX Request: [${projectType.toUpperCase()}] ${name}`,
    //   html: `
    //     <h2>New WaveX Project Request</h2>
    //     <p><strong>Name:</strong> ${name}</p>
    //     <p><strong>Email:</strong> ${email}</p>
    //     <p><strong>Type:</strong> ${projectType}</p>
    //     <p><strong>Budget:</strong> ${budget}</p>
    //     <p><strong>Message:</strong> ${message}</p>
    //   `
    // });
    // -------------------------------------------------------------

    // Mock logger for local development
    console.log('New Contact Submission logged:', {
      name,
      email,
      projectType,
      budget,
      message,
      receivedAt: new Date().toISOString()
    });

    return NextResponse.json(
      { message: 'Project request logged successfully.' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact Form API error:', error);
    return NextResponse.json(
      { message: 'Internal server error occurred.' },
      { status: 500 }
    );
  }
}
