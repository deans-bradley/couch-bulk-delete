import fs from 'fs';

export async function mapQuestions(inputFile, outputFile) {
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

      let questions = [];

      for (let i = 0; i < data.length; i++) {
        const question = {
          Nr: data[i].value.Nr,
          QuestionTextKey: data[i].value.QuestionTextKey,
          MessageKey: data[i].value.MessageKey,
          QuestionSectionId: data[i].value.QuestionSectionId,
          DeferralDuration: data[i].value.DeferralDuration,
          RequestDate: data[i].value.RequestDate,
          RequestDateRange: data.value[i].RequestDateRange,
          RequestOnlyFutureDates: data[i].value.RequestOnlyFutureDates,
          RequestOnlyPastDates: data[i].value.RequestOnlyPastDates,
          RequestCountry: data[i].value.RequestCountry,
          RequestMalariaCountry: data[i].value.RequestMalariaCountry,
          RequestText: data[i].value.RequestText,
          ShowContactNurse: data[i].value.ShowContactNurse,
          ShowSensitivityNotification: data[i].value.ShowSensitivityNotification,
          ShowTherapeuticDonorNotification: data[i].value.ShowTherapeuticDonorNotification,
          ShowHEPQuery: data[i].value.ShowHEPQuery,
          IsSexualNature: data[i].value.IsSexualNature,
          IsFitnessLetterRequired: data[i].value.IsFitnessLetterRequired,
          PulseQuestionOrder: data[i].value.PulseQuestionOrder,
          PulseQuestionSectionId: data[i].value.PulseQuestionSectionId,
          $doctype: "Question"
        };

        questions.push(question);
      }

      const jsonOutput = JSON.stringify(questions, null, 2)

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