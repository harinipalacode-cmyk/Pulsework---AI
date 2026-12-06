import sanitizeHtml from "sanitize-html";

const sanitizeOutput = (text) => {
    return sanitizeHtml(text,{
        allowedTags:[],         //removes the html tags
        allowedAttributes:{}     // removes the html attributes
    }).trim();
};

export default sanitizeOutput;