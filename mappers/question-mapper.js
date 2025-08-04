import { promises as fs } from 'fs';

export async function mapTranslations(inputFile, outputFile) {
  return new Promise((resolve, reject) => {
    if (!fs.existsSync(inputFile)) {
      reject(new Error(`Input file not found: ${inputFile}`));
      return;
    }

    fs.readFile(inputFile, 'utf8', async (err, fileData) => {
      if (err) {
        reject(err);
        return;
      }
      let data;
      try {
        data = JSON.parse(fileData);
      } catch (parseErr) {
        reject(new Error(`Failed to parse JSON: ${parseErr.message}`));
        return;
      }

      const questionnaire = data.questionnaire;
      let translations = [];

      for (let i = 0; i < questionnaire.length; i++) {
        const questionNumber = questionnaire[i].questionNumber;
        const keyNumber = questionNumber < 10 ? `00${questionNumber}` : `0${questionNumber}`;
        const key = `mob_questionnaire-Msg_${keyNumber}`;
        const languageId = '7f3db8fc62d20aa75379aa7c007b9806'; // afrikaans
        const compositeKey = `${key}__${languageId}`;

        const questionTranslation = {
          Key: key,
          LanguageId: languageId,
          CompositeKey: compositeKey,
          Value: questionnaire[i].info,
          $doctype: 'Translation'
        };

        translations.push(questionTranslation);
      }

      const jsonOutput = JSON.stringify(translations, null, 2)

      fs.writeFile(outputFile, jsonOutput, 'utf8', (writeErr) => {
        if (writeErr) {
          reject(writeErr);
          return;
        }
        resolve();
      });
    });
  });
}