const { z } = require('zod');
const prisma = require('../prismaClient');

const createCommentSchema = z.object({
    content: z.string().min(3, 'Comentário deve ter no mínimo 3 caracteres')
});

exports.listByDemandId = async (req, res) => {
    try {
        const { id } = req.params;

        const demand = await prisma.demand.findUnique({ where: { id } });
        if (!demand) {
            return res.status(404).json({ error: 'Demanda não encontrada' });
        }

        const comments = await prisma.comment.findMany({
            where: { demandId: id },
            include: { user: { select: { id: true, name: true } } },
            orderBy: { createdAt: 'asc' }
        });

        res.json(comments);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erro ao listar comentários' });
    }
};

exports.create = async (req, res) => {
    try {
        const { id } = req.params;

        const parsedData = createCommentSchema.safeParse(req.body);
        if (!parsedData.success) {
            return res.status(400).json({ error: parsedData.error.errors[0].message });
        }

        const demand = await prisma.demand.findUnique({ where: { id } });
        if (!demand) {
            return res.status(404).json({ error: 'Demanda não encontrada' });
        }

        const comment = await prisma.comment.create({
            data: {
                content: parsedData.data.content,
                demandId: id,
                userId: req.userId
            },
            include: { user: { select: { id: true, name: true } } }
        });

        res.status(201).json(comment);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erro ao adicionar comentário' });
    }
};
