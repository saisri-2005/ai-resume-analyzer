import { useState } from 'react';

import * as pdfjsLib from 'pdfjs-dist';

import pdfWorker from 'pdfjs-dist/build/pdf.worker?url';

pdfjsLib.GlobalWorkerOptions.workerSrc =
  pdfWorker;

interface Props {
  setResumeText: React.Dispatch<
    React.SetStateAction<string>
  >;
}

function ResumeUpload({
  setResumeText,
}: Props) {
  const [fileName, setFileName] =
    useState('');

  const extractTextFromPDF =
    async (file: File) => {
      const arrayBuffer =
        await file.arrayBuffer();

      const pdf =
        await pdfjsLib.getDocument({
          data: arrayBuffer,
        }).promise;

      let fullText = '';

      for (
        let i = 1;
        i <= pdf.numPages;
        i++
      ) {
        const page =
          await pdf.getPage(i);

        const textContent =
          await page.getTextContent();

        const textItems =
          textContent.items as any[];

        const pageText = textItems
          .map((item) => item.str)
          .join(' ');

        fullText +=
          pageText + ' ';
      }

      setResumeText(fullText);

      console.log(fullText);
    };

  const handleFileChange =
    async (
      e: React.ChangeEvent<HTMLInputElement>
    ) => {
      const file =
        e.target.files?.[0];

      if (!file) return;

      setFileName(file.name);

      if (
        file.type ===
        'application/pdf'
      ) {
        await extractTextFromPDF(
          file
        );
      } else {
        alert(
          'Please upload a PDF file'
        );
      }
    };

  return (
    <div>
      <input
        type="file"
        accept=".pdf"
        onChange={
          handleFileChange
        }
      />

      {fileName && (
        <p>{fileName}</p>
      )}
    </div>
  );
}

export default ResumeUpload;