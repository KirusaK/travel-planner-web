const admin_roles= ["admin", "super_admin"]

export function requireRole(...roles) {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({error: 'Access denied'});
        }

        next();
    }
}

export function requireSelf(req, res, next) {
    if (Number(req.params.id) !== req.user?.id) {
        return res.status(403).json({ error: "Access denied" });
    }
    next();
}