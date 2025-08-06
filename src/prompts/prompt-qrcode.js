import chalk from "chalk";

const promptQRCode = [
    {
        name: "link",
        description: chalk.blue("Digite o link para gerar o QR Code"),
    },
    {
        name: "type",
        description: chalk.blue("Escolha entre o tipo 1) NORMAL ou 2) TERMINAL"),
        pattern: /^[1-2]+$/,
        message: chalk.red.italic("Apenas números 1 ou 2"),
        required: true,
    }

];

export default promptQRCode;