
const sanitizeHtml = (text) => {
    return String(text)
        .replace(/<[^>]*>/g, "")
        .trim();
};

export default sanitizeHtml;
