import { PrismaClient, EstadoPanorama } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Crear Categorías
  const catCultura = await prisma.categoria.upsert({
    where: { slug: 'cultura-arte' },
    update: {},
    create: {
      nombre: 'Cultura & Arte',
      slug: 'cultura-arte',
      icono: 'palette',
      color: '#8B5CF6',
    },
  });

  const catMusica = await prisma.categoria.upsert({
    where: { slug: 'musica-conciertos' },
    update: {},
    create: {
      nombre: 'Música & Conciertos',
      slug: 'musica-conciertos',
      icono: 'music',
      color: '#EC4899',
    },
  });

  const catGastronomia = await prisma.categoria.upsert({
    where: { slug: 'gastronomia' },
    update: {},
    create: {
      nombre: 'Gastronomía & Ferias',
      slug: 'gastronomia',
      icono: 'utensils',
      color: '#F59E0B',
    },
  });

  const catDeporte = await prisma.categoria.upsert({
    where: { slug: 'deporte-aire-libre' },
    update: {},
    create: {
      nombre: 'Deporte & Aire Libre',
      slug: 'deporte-aire-libre',
      icono: 'activity',
      color: '#10B981',
    },
  });

  const catFamilia = await prisma.categoria.upsert({
    where: { slug: 'familia-ninos' },
    update: {},
    create: {
      nombre: 'Familia & Niños',
      slug: 'familia-ninos',
      icono: 'smile',
      color: '#3B82F6',
    },
  });

  console.log('Categorías creadas.');

  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const day = today.getDate();

  // Panoramas para hoy y los próximos días
  const samplePanoramas = [
    {
      titulo: 'Feria Gastronómica Barrio Italia',
      descripcion: 'Disfruta de más de 30 stands de comida de autor, música en vivo y degustaciones al aire libre.',
      categoriaId: catGastronomia.id,
      fechaInicio: new Date(year, month, day, 12, 0),
      fechaFin: new Date(year, month, day, 21, 0),
      horario: '12:00 - 21:00 hrs',
      region: 'Región Metropolitana de Santiago',
      ciudad: 'Santiago',
      comuna: 'Providencia',
      barrio: 'Barrio Italia',
      direccion: 'Av. Italia 1350',
      costo: 0,
      esGratis: true,
      imagenUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
      organizador: 'Municipalidad de Providencia',
      estado: EstadoPanorama.ACTIVO,
    },
    {
      titulo: 'Concierto Jazz Bajo las Estrellas',
      descripcion: 'Noche de jazz en vivo en el anfiteatro del parque con destacados músicos nacionales.',
      categoriaId: catMusica.id,
      fechaInicio: new Date(year, month, day, 19, 30),
      fechaFin: new Date(year, month, day, 22, 0),
      horario: '19:30 - 22:00 hrs',
      region: 'Región Metropolitana de Santiago',
      ciudad: 'Santiago',
      comuna: 'Las Condes',
      barrio: 'Parque Araucano',
      direccion: 'Av. Presidente Riesco 5698',
      costo: 5000,
      esGratis: false,
      imagenUrl: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=800&q=80',
      organizador: 'Corporación Cultural Las Condes',
      estado: EstadoPanorama.ACTIVO,
    },
    {
      titulo: 'Exposición de Fotografía Urbana Santiago Vivo',
      descripcion: 'Recorrido visual por la arquitectura e historia de los barrios emblemáticos de Santiago.',
      categoriaId: catCultura.id,
      fechaInicio: new Date(year, month, day, 10, 0),
      fechaFin: new Date(year, month, day, 18, 0),
      horario: '10:00 - 18:00 hrs',
      region: 'Región Metropolitana de Santiago',
      ciudad: 'Santiago',
      comuna: 'Santiago',
      barrio: 'Lastarria',
      direccion: 'José Victorino Lastarria 307',
      costo: 0,
      esGratis: true,
      imagenUrl: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=800&q=80',
      organizador: 'Centro Cultural MAVI',
      estado: EstadoPanorama.ACTIVO,
    },
    {
      titulo: 'Cicletada Familiar Familiar Parque Metropolitano',
      descripcion: 'Ruta guiada en bicicleta por los miradores del cerro San Cristóbal. Apta para toda la familia.',
      categoriaId: catDeporte.id,
      fechaInicio: new Date(year, month, day + 1, 9, 0),
      fechaFin: new Date(year, month, day + 1, 12, 0),
      horario: '09:00 - 12:00 hrs',
      region: 'Región Metropolitana de Santiago',
      ciudad: 'Santiago',
      comuna: 'Recoleta',
      barrio: 'Parquemet',
      direccion: 'Acceso Pío Nono, Cerro San Cristóbal',
      costo: 0,
      esGratis: true,
      imagenUrl: 'https://images.unsplash.com/photo-1541625602330-2277a4c46182?auto=format&fit=crop&w=800&q=80',
      organizador: 'Parquemet Santiago',
      estado: EstadoPanorama.ACTIVO,
    },
    {
      titulo: 'Taller Infantil de Cerámica y Pintura',
      descripcion: 'Taller práctico de modelado en greda y pintura acrílica para niños de 5 a 12 años.',
      categoriaId: catFamilia.id,
      fechaInicio: new Date(year, month, day + 1, 15, 0),
      fechaFin: new Date(year, month, day + 1, 17, 0),
      horario: '15:00 - 17:00 hrs',
      region: 'Región Metropolitana de Santiago',
      ciudad: 'Santiago',
      comuna: 'Ñuñoa',
      barrio: 'Plaza Ñuñoa',
      direccion: 'Irarrázaval 3550',
      costo: 3500,
      esGratis: false,
      imagenUrl: 'https://images.unsplash.com/photo-1560421683-6856ea585c78?auto=format&fit=crop&w=800&q=80',
      organizador: 'Casa de la Cultura Ñuñoa',
      estado: EstadoPanorama.ACTIVO,
    },
  ];

  for (const p of samplePanoramas) {
    await prisma.panorama.create({ data: p });
  }

  console.log('Panoramas de muestra creados exitosamente.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
