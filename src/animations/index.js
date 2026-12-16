export const fadeUp = {
    hidden: { opacity: 0, y: 60 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: .7, ease: "easeOut" }
    }
};

export const staggerContainer = {
    hidden: {},
    show: { transition: { staggerChildren: .15 } }
};
