export const formatCurrency = (amount, currencyCode = "GTQ") => {
    const value = Number(amount) || 0;
    try {
        return new Intl.NumberFormat("es-GT", {
            style: "currency",
            currency: currencyCode,
        }).format(value);
    } catch {
        return `Q${value.toFixed(2)}`;
    }
};

export const maskAccountNumber = (accountNumber = "") => {
    const str = String(accountNumber);
    if (str.length <= 4) return str;
    return `•••• ${str.slice(-4)}`;
};

export const formatDate = (isoDate) => {
    if (!isoDate) return "";
    const date = new Date(isoDate);
    return date.toLocaleString("es-GT", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
};
