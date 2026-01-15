import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    console.log('Start seeding ...')

    // 1. Seed User (Admin)
    const adminEmail = 'admin@brandure.com'
    const existingUser = await prisma.user.findUnique({ where: { email: adminEmail } })

    if (!existingUser) {
        await prisma.user.create({
            data: {
                email: adminEmail,
                password: 'admin123',
                name: 'Super Admin',
                role: 'admin',
                profilePicture: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
            },
        })
        console.log('Created admin user')
    }

    // 2. Seed Categories
    const categoriesData = [
        { name: 'Development' },
        { name: 'Design' },
        { name: 'Marketing' },
        { name: 'Strategy' },
    ]

    for (const cat of categoriesData) {
        const existing = await prisma.category.findUnique({ where: { name: cat.name } })
        if (!existing) {
            await prisma.category.create({ data: cat })
        }
    }
    console.log('Seeded categories')

    // Helper to get category ID
    const getCatId = async (name: string) => {
        const cat = await prisma.category.findUnique({ where: { name } })
        return cat?.id
    }

    const devId = await getCatId('Development')
    const designId = await getCatId('Design')
    const marketingId = await getCatId('Marketing')

    // 3. Seed Services
    const servicesData = [
        {
            title: 'Web Application Development',
            description: 'Custom full-stack web applications built with React, Next.js, and Node.js. Scalable, secure, and high-performance solutions tailored to your business needs.',
            minPrice: 5000,
            maxPrice: 20000,
            imageUrl: 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=800',
            categoryId: devId,
        },
        {
            title: 'Mobile App Development',
            description: 'Native and cross-platform mobile apps for iOS and Android using React Native or Flutter. Deliver seamless experiences to your users on the go.',
            minPrice: 8000,
            maxPrice: 30000,
            imageUrl: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800',
            categoryId: devId,
        },
        {
            title: 'UI/UX Design System',
            description: 'Comprehensive design systems, user interface design, and user experience research. We create intuitive and beautiful interfaces that users love.',
            minPrice: 3000,
            maxPrice: 15000,
            imageUrl: 'https://images.unsplash.com/photo-1586717791821-3f44a5638d48?auto=format&fit=crop&q=80&w=800',
            categoryId: designId,
        },
        {
            title: 'Brand Identity & Strategy',
            description: 'Complete branding packages including logo design, color palettes, typography, and brand voice guidelines to set your business apart.',
            minPrice: 4000,
            maxPrice: 12000,
            imageUrl: 'https://images.unsplash.com/photo-1434626881859-194d67b2b86f?auto=format&fit=crop&q=80&w=800',
            categoryId: designId,
        },
        {
            title: 'SEO & Performance Marketing',
            description: 'Data-driven SEO strategies and performance marketing campaigns to increase visibility, traffic, and conversions for your digital products.',
            minPrice: 2000,
            maxPrice: 8000,
            imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
            categoryId: marketingId,
        },
    ]

    // 3. Seed Services
    for (const s of servicesData) {
        const existing = await prisma.service.findFirst({
            where: { title: s.title, categoryId: s.categoryId }
        })
        if (!existing) {
            await prisma.service.create({ data: s })
            console.log(`Created service: ${s.title}`)
        }
    }

    // 4. Seed Team Members
    const teamData = [
        {
            name: 'Sarah Jenkins',
            role: 'CEO & Founder',
            experience: 12,
            skills: ['Leadership', 'Strategy', 'Business Dev'],
            techSkills: ['Management', 'Public Speaking'],
            description: 'Visionary leader with over a decade of experience in the tech industry.',
            profilePicture: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
        },
        {
            name: 'David Chen',
            role: 'CTO',
            experience: 10,
            skills: ['Architecture', 'Cloud', 'Security'],
            techSkills: ['AWS', 'Node.js', 'Python', 'Go'],
            description: 'Tech enthusiast passionate about scalable architecture and emerging technologies.',
            profilePicture: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
        },
        {
            name: 'Jessica Lee',
            role: 'Lead Designer',
            experience: 8,
            skills: ['UI/UX', 'Branding', 'Prototyping'],
            techSkills: ['Figma', 'Adobe XD', 'Sketch'],
            description: 'Award-winning designer with a keen eye for detail and user-centric approach.',
            profilePicture: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400',
        },
        {
            name: 'Michael Ross',
            role: 'Senior Developer',
            experience: 7,
            skills: ['Frontend', 'Performance', 'Testing'],
            techSkills: ['React', 'TypeScript', 'Next.js', 'Tailwind'],
            description: 'Full-stack wizard specializing in modern frontend frameworks and performance optimization.',
            profilePicture: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400',
        },
    ]

    // 4. Seed Team Members
    for (const t of teamData) {
        const existing = await prisma.teamMember.findFirst({ where: { name: t.name } })
        if (!existing) {
            await prisma.teamMember.create({ data: t })
            console.log(`Created team member: ${t.name}`)
        }
    }

    // 5. Seed Projects
    const projectsData = [
        {
            title: 'FinTech Dashboard',
            description: 'A comprehensive financial analytics dashboard for a leading fintech startup. Features real-time data visualization, transaction tracking, and report generation.',
            projectUrl: 'https://example.com/fintech',
            imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
        },
        {
            title: 'HealthCare App',
            description: 'Patient management interactive mobile application allowing appointment scheduling, telemedicine consultations, and medical record access.',
            projectUrl: 'https://example.com/health',
            imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800',
        },
        {
            title: 'E-Commerce Redesign',
            description: 'Complete UI/UX overhaul for a fashion retailer, resulting in a 40% increase in conversion rates and improved mobile engagement.',
            projectUrl: 'https://example.com/shop',
            imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800',
        },
        {
            title: 'Real Estate Platform',
            description: 'Property listing and management platform with map integration, virtual tours, and agent portal.',
            projectUrl: 'https://example.com/realestate',
            imageUrl: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800',
        },
    ]

    // 5. Seed Projects
    for (const p of projectsData) {
        const existing = await prisma.project.findFirst({ where: { title: p.title } })
        if (!existing) {
            await prisma.project.create({ data: p })
            console.log(`Created project: ${p.title}`)
        }
    }

    // 6. Seed Reviews
    const reviewsData = [
        {
            clientName: 'Alice Cooper',
            companyName: 'TechFlow Inc.',
            rating: 5,
            feedback: 'Brandure transformed our digital presence. Their team is incredibly talented and professional. The new website exceeds our expectations.',
        },
        {
            clientName: 'Robert Fox',
            companyName: 'GreenLeaf Ventures',
            rating: 5,
            feedback: 'Outstanding service from start to finish. They understood our vision perfectly and executed it with precision. Highly recommended!',
        },
        {
            clientName: 'Eleanor Pena',
            companyName: 'Creative Studios',
            rating: 4,
            feedback: 'Great job on the mobile app. The UI is intuitive and the performance is solid. Delivered on time and within budget.',
        },
    ]

    // 6. Seed Reviews
    for (const r of reviewsData) {
        const existing = await prisma.review.findFirst({ where: { clientName: r.clientName, companyName: r.companyName } })
        if (!existing) {
            await prisma.review.create({ data: r })
            console.log(`Created review from: ${r.clientName}`)
        }
    }

    // 7. Seed Blog Posts
    const postsData = [
        {
            title: 'The Future of Web Development in 2025',
            slug: 'future-web-dev-2025',
            author: 'David Chen',
            content: 'As we move further into the decade, web development is evolving at a breakneck pace. From AI-driven code generation to the rise of WebAssembly, the landscape is shifting. In this post, we explore the key trends defining the next era of the web...',
            imageUrl: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&q=80&w=800',
        },
        {
            title: 'Why User Experience Matters More Than Ever',
            slug: 'ux-matters-2025',
            author: 'Jessica Lee',
            content: 'In a crowded digital marketplace, user experience is the ultimate differentiator. It is no longer just about looking good; it is about how it feels and functions. We dive deep into the psychology of design and how to build products that resonate...',
            imageUrl: 'https://images.unsplash.com/photo-1586717791821-3f44a5638d48?auto=format&fit=crop&q=80&w=800',
        },
        {
            title: 'Scaling Node.js Applications',
            slug: 'scaling-nodejs',
            author: 'Michael Ross',
            content: 'Node.js is powerful, but scaling it effectively requires a solid strategy. We discuss microservices, load balancing, and clustering techniques to handle millions of requests without breaking a sweat...',
            imageUrl: 'https://images.unsplash.com/photo-1627398242450-2701705a6ab3?auto=format&fit=crop&q=80&w=800',
        },
    ]

    // 7. Seed Blog Posts
    for (const p of postsData) {
        const existing = await prisma.post.findUnique({ where: { slug: p.slug } })
        if (!existing) {
            await prisma.post.create({ data: p })
            console.log(`Created post: ${p.title}`)
        }
    }

    // 8. Seed Contacts (Inquiries)
    const contactsData = [
        {
            name: 'John Smith',
            email: 'john.smith@example.com',
            message: 'Hi, I am looking for a quote for a custom e-commerce website.',
            subject: 'Project Inquiry',
            status: 'new',
        },
        {
            name: 'Emily Davis',
            email: 'emily.d@example.com',
            message: 'We need help with our branding strategy. Can we schedule a call?',
            subject: 'Partnership',
            status: 'read',
        },
    ]

    // 8. Seed Contacts (Inquiries)
    for (const c of contactsData) {
        // Check if duplicate contact by email and subject to avoid spam
        const existing = await prisma.contact.findFirst({ where: { email: c.email, subject: c.subject } })
        if (!existing) {
            await prisma.contact.create({ data: c })
            console.log(`Created contact from: ${c.name}`)
        }
    }

    console.log('Seeding finished.')
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
