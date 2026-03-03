const { z } = require('zod');
const prisma = require('../prismaClient');

const createDemandSchema = z.object({
    title: z.string().min(5, 'Título deve ter no mínimo 5 caracteres'),
    description: z.string().min(20, 'Descrição deve ter no mínimo 20 caracteres'),
    category: z.enum(['AGUA', 'ILUMINACAO', 'BURACOS_VIAS', 'SAUDE', 'OUTROS']),
    location: z.string().optional().nullable()
});

exports.list = async (req, res) => {
    try {
        const { category } = req.query;
        const where = category ? { category } : {};

        const demands = await prisma.demand.findMany({
            where,
            orderBy: { createdAt: 'desc' },
            include: {
                user: { select: { id: true, name: true } },
                _count: { select: { comments: true } }
            }
        });

        res.json(demands);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erro ao listar demandas' });
    }
};

exports.getById = async (req, res) => {
    try {
        const { id } = req.params;
        const demand = await prisma.demand.findUnique({
            where: { id },
            include: {
                user: { select: { id: true, name: true } },
                comments: {
                    include: { user: { select: { id: true, name: true } } },
                    orderBy: { createdAt: 'asc' }
                }
            }
        });

        if (!demand) {
            return res.status(404).json({ error: 'Demanda não encontrada' });
        }

        res.json(demand);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erro ao buscar demanda' });
    }
};

exports.create = async (req, res) => {
    try {
        const parsedData = createDemandSchema.safeParse(req.body);
        if (!parsedData.success) {
            return res.status(400).json({ error: parsedData.error.errors[0].message });
        }

        const { title, description, category, location } = parsedData.data;

        const demand = await prisma.demand.create({
            data: {
                title,
                description,
                category,
                location,
                userId: req.userId
            }
        });

        res.status(201).json(demand);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erro ao criar demanda' });
    }
};
