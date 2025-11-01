import { NextResponse } from 'next/server';
import { Resend } from 'resend';

type ContactPayload = {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
};

const REQUIRED_FIELDS: (keyof ContactPayload)[] = ['name', 'phone', 'email', 'service', 'message'];

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const data = (await request.json()) as Partial<ContactPayload>;

    const missing = REQUIRED_FIELDS.filter((field) => {
      const value = data[field];
      return typeof value !== 'string' || value.trim().length === 0;
    });

    if (missing.length > 0) {
      return NextResponse.json(
        {
          error: `Los siguientes campos son requeridos: ${missing.join(', ')}`,
        },
        { status: 400 },
      );
    }

    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json(
        { error: 'Falta configurar RESEND_API_KEY en el servidor.' },
        { status: 500 },
      );
    }

    const contactTo =
      process.env.VETCOL_CONTACT_TO ?? process.env.VETCOL_APPOINTMENTS_TO ?? 'vetcol.veterinaria@gmail.com';
    const fromAddress = process.env.VETCOL_CONTACT_FROM ?? 'VetiBot <onboarding@resend.dev>';

    const payload = REQUIRED_FIELDS.reduce((accumulator, field) => {
      accumulator[field] = (data[field] ?? '').trim();
      return accumulator;
    }, {} as ContactPayload);

    const html = `
      <h2>Nueva consulta desde el formulario de contacto</h2>
      <p><strong>Nombre:</strong> ${payload.name}</p>
      <p><strong>Teléfono:</strong> ${payload.phone}</p>
      <p><strong>Email:</strong> ${payload.email}</p>
      <p><strong>Servicio de interés:</strong> ${payload.service}</p>
      <p><strong>Mensaje:</strong></p>
      <p>${payload.message.replace(/\n/g, '<br />')}</p>
    `;

    await resend.emails.send({
      from: fromAddress,
      to: contactTo,
      subject: 'Nueva consulta desde la web (Formulario)',
      html,
      replyTo: payload.email,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('[contact] POST error:', error);
    return NextResponse.json(
      { error: 'No pudimos enviar tu consulta en este momento. Intentalo más tarde.' },
      { status: 500 },
    );
  }
}
