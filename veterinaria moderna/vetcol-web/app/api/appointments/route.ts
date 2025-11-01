import { NextResponse } from 'next/server';
import { Resend } from 'resend';

type AppointmentPayload = {
  name: string;
  pet: string;
  service: string;
  date: string;
  phone: string;
  email: string;
};

const REQUIRED_FIELDS: (keyof AppointmentPayload)[] = [
  'name',
  'pet',
  'service',
  'date',
  'phone',
  'email',
];

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const data = (await request.json()) as Partial<AppointmentPayload>;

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
        {
          error: 'Falta configurar la variable de entorno RESEND_API_KEY en el servidor.',
        },
        { status: 500 },
      );
    }

    const appointment = REQUIRED_FIELDS.reduce((accumulator, field) => {
      accumulator[field] = (data[field] ?? '').trim();
      return accumulator;
    }, {} as AppointmentPayload);

    const html = `
      <h2>Nueva solicitud de turno</h2>
      <p><strong>Nombre:</strong> ${appointment.name}</p>
      <p><strong>Mascota:</strong> ${appointment.pet}</p>
      <p><strong>Servicio:</strong> ${appointment.service}</p>
      <p><strong>Fecha preferida:</strong> ${appointment.date}</p>
      <p><strong>Teléfono:</strong> ${appointment.phone}</p>
      <p><strong>Email:</strong> ${appointment.email}</p>
    `;

    const fromAddress = process.env.VETCOL_APPOINTMENTS_FROM ?? 'VetiBot <onboarding@resend.dev>';

    await resend.emails.send({
      from: fromAddress,
      to: process.env.VETCOL_APPOINTMENTS_TO ?? 'vetcol.veterinaria@gmail.com',
      subject: 'Nueva solicitud de turno (VetiBot)',
      html,
      replyTo: appointment.email,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('[appointments] POST error:', error);
    return NextResponse.json(
      {
        error: 'No pudimos enviar el turno en este momento. Intentalo más tarde.',
      },
      { status: 500 },
    );
  }
}
