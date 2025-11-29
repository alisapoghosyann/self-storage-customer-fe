import { useDropzone } from 'react-dropzone';
import { useMemo, useRef } from 'react';
import Button from '@/app/elements/button/button';
import { Text, TextStyle } from '@/app/elements/typography/text';
import DragAreaIcon from '@/assets/icons/drag-area.svg';
import { twMerge } from 'tailwind-merge';
import Image from 'next/image';
import CloseIcon from '@/assets/icons/close-icon.svg';
import CompanyLogo from '@/assets/images/logo.png';

interface FileUploadProps {
  acceptedTypes?: { [key: string]: string[] };
  maxFiles?: number;
  label?: string;
  onFilesChange?: (files: File[]) => void;
  onUpload?: (url: string) => void;
  value: string;
  className?: string;
  files?: File[] | null;
  currentImageUrl?: string;
  customId?: string;
}

const FileUpload = ({
  acceptedTypes = { 'image/*': [] },
  maxFiles = 1,
  onFilesChange = () => {},
  value,
  className,
  files,
  currentImageUrl,
  customId,
}: FileUploadProps) => {
  const onDrop = (acceptedFiles: File[]) => {
    onFilesChange(acceptedFiles.slice(0, maxFiles));
  };

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleReplaceClick = () => {
    fileInputRef.current?.click();
  };

  const handleRemove = () => {
    fileInputRef.current!.value = '';
    onFilesChange([]);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: acceptedTypes,
    disabled: !!files && files.length > 0,
  });

  const imageUrl = useMemo(() => {
    if (Array.isArray(files) && files.length > 0) {
      return URL.createObjectURL(files[0]);
    }
    if (currentImageUrl) return currentImageUrl;
    return null;
  }, [files, currentImageUrl]);

  return (
    <div className="w-full space-y-2">
      <div className="flex items-center gap-1">
        <Text
          style={TextStyle.BodySmMedium}
          value={value}
          className="text-gray-600"
        />
      </div>

      <div
        {...(files && files.length > 0 ? {} : getRootProps())}
        className={twMerge(
          'relative h-full w-full rounded-[10px] border-2 border-dashed border-gray-600 text-center',
          isDragActive ? 'bg-primary-50' : 'bg-white',
          className,
        )}
      >
        <label
          htmlFor={customId || 'file'}
          className={twMerge(
            'absolute left-0 z-10 h-full w-full opacity-0',
            files && files.length > 0 ? 'cursor-not-allowed' : 'cursor-pointer',
          )}
        ></label>
        <input
          {...getInputProps()}
          type="file"
          ref={fileInputRef}
          id={customId || 'file'}
          onChange={(e) => {
            const newFiles = [...(e.target.files ?? [])];
            if (newFiles.length === 0) {
              return;
            }
            if (files && files.length > 0) {
              handleRemove();
            }
            onFilesChange(newFiles);
            getInputProps().onChange?.(e);
          }}
        />
        {(files && files.length > 0 && files[0] instanceof File) || imageUrl ? (
          <div className="h-full w-full">
            {imageUrl ? (
              <Image
                src={imageUrl}
                alt="Uploaded Image"
                className="pointer-events-none m-auto h-full w-auto rounded-md object-contain"
                width={430}
                height={200}
              />
            ) : currentImageUrl ? null : (
              <Image
                src={CompanyLogo.src}
                alt="Default Logo"
                className="pointer-events-none m-auto h-full w-auto rounded-md object-contain"
                width={430}
                height={200}
              />
            )}

            <Button
              className="absolute right-0 top-0 z-10 me-2 mt-2 p-0"
              type="button"
              onClick={handleRemove}
            >
              <CloseIcon />
            </Button>
          </div>
        ) : (
          <div className="p-6">
            <div className="flex flex-col items-center justify-center gap-2">
              <DragAreaIcon />
              <Text
                style={TextStyle.BodySmMedium}
                className="text-gray-900"
                value="Insert Image"
              />
              <Text
                style={TextStyle.BodySmNormal}
                className="text-gray-600"
                value="JPG, PNG"
              />
            </div>
            <Text
              style={TextStyle.BodySmNormal}
              className="text-gray-600"
              value="file size no more than 5MB"
            />
          </div>
        )}
      </div>

      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="upload"
          onClick={handleReplaceClick}
          className="mt-1 h-10 w-full px-4 py-2"
        >
          {files && files.length > 0 ? 'Update' : 'Upload'}
        </Button>
      </div>
    </div>
  );
};

export default FileUpload;
