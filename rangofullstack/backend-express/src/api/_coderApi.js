import {
    createRequire
} from "module";

const require = createRequire(
    import.meta.url);

import {
    word
} from "../helpers/_coderAlphabet.js";
import {
    num
} from "../helpers/_coderAlphabet.js";

export const coderApi = (app) => {
    app.post('/api/coder/encode', (req, res) => {
        console.log(req.body)
        const {text} = req.body

        let result = "";
        let doc = ""

        doc = text.split("")

        for (let i = 0; i < text.length; i++) {
            for (let j = 0; j < word.length; j++) {
                if (doc[i] == word[j]) {
                    result += num[j] + " "
                }
            }
        }

        result = u(result);
        return res.json(result);
    })
}

export const decoderApi = (app) => {
    app.post('/api/coder/defcode', (req, res) => {
        console.log("Пришло с фронта:", req.body);
        const { resu } = req.body;

        // ШАГ 1: Разбиваем сплошную строку на куски по 8 символов
        const chunks = [];
        for (let i = 0; i < resu.length; i += 8) {
            chunks.push(resu.slice(i, i + 8));
        }
        console.log("Куски по 8 бит:", chunks);

        // ШАГ 2: Переводим каждый кусок из двоичной системы в десятичную
        const numbers = chunks.map(chunk => parseInt(chunk, 2));
        console.log("Полученные числа:", numbers); // [9, 71, 93, 90, 101, 31]

        // ШАГ 3: Ищем каждое число в словаре и собираем буквы
        let resultString = "";
        for (let i = 0; i < numbers.length; i++) {
            // Ищем индекс числа в массиве num
            const index = num.indexOf(numbers[i]);
            if (index !== -1) {
                // Если число найдено, берем букву по этому же индексу из word
                resultString += word[index];
            }
        }

        console.log("Результат расшифровки:", resultString);
        return res.json(resultString);
    })
}
// Шифровка
const u = (binar01) => {
    const nums = binar01.split(" ");
    console.log(nums)

    const result = nums.map((item) => {
        const num = parseInt(item, 10);
        if (isNaN(num)) return '';
        if (num === 0) return '00000000';

        let bin = '';
        let n = Math.abs(num);
        while (n > 0) {
            bin = (n % 2) + bin;
            n = Math.floor(n / 2);
        }
        return (num < 0 ? '-' : '') + bin.padStart(8, '0');
    });

    return result.join("");``
}



// const deshifr = () => {
//   let result = "";
//   doc = res.split(" ")
//   for (let i = 0; i < res.length; i++) {
//     for (let j = 0; j < word.length; j++) {
//       if (Number(doc[i]) == num[j]) {
//         result += word[j] + ""
//       }
//     }
//   }

//   setResultat1(result);
// };



// Шиврования букв в цифры
// const shifr = () => {
//   let result = "";
//   doc = text.split("")
//   for (let i = 0; i < text.length; i++) {
//     for (let j = 0; j < word.length; j++) {
//       if (doc[i] == word[j]) {
//         result += num[j] + " "
//       }
//     }
//   }
//   setResultat(result);
// };



// const u = (binar01: string) => {
//const nums = binar01.split(" ");
//
//const result = nums.map((item: string) => {
//const num = parseInt(item, 10);
//if (isNaN(num)) return '';
//if (num === 0) return '00000000';
//
//let bin = '';
//let n = Math.abs(num);
//while (n > 0) {
//bin = (n % 2) + bin;
//n = Math.floor(n / 2);
//}
//return (num < 0 ? '-' : '') + bin.padStart(8, '0');
//});
//
//setResultat3(result.join(""));