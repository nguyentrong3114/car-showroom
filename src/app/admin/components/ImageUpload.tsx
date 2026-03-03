"use client";

import { CldUploadWidget } from "next-cloudinary";
import { FaImage, FaTrash } from "react-icons/fa";
import Image from "next/image";

interface ImageUploadProps {
    value: string[];
    onChange: (value: string) => void;
    onRemove: (value: string) => void;
}

const ImageUpload: React.FC<ImageUploadProps> = ({
    onChange,
    onRemove,
    value,
}) => {
    const onUpload = (result: any) => {
        onChange(result.info.secure_url);
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center flex-wrap gap-4">
                {value.map((url, i) => (
                    url && (
                        <div key={url} className="relative w-[150px] h-[150px] rounded-xl overflow-hidden border border-neutral-200">
                            <div className="absolute z-10 top-2 right-2">
                                <button
                                    type="button"
                                    onClick={() => onRemove(url)}
                                    className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-full shadow-sm transition-colors"
                                >
                                    <FaTrash className="w-3 h-3" />
                                </button>
                            </div>
                            <Image
                                fill
                                className="object-cover"
                                alt={`Image ${i}`}
                                src={url}
                            />
                        </div>
                    )
                ))}
            </div>

            <CldUploadWidget
                onSuccess={onUpload}
                uploadPreset="car_showroom" // Define your default unsigned preset in Cloudinary
                options={{
                    maxFiles: 10,
                }}
            >
                {({ open }) => {
                    const onClick = (e: React.MouseEvent<HTMLButtonElement>) => {
                        e.preventDefault();
                        open();
                    }

                    return (
                        <button
                            type="button"
                            onClick={onClick}
                            className="flex items-center gap-2 bg-neutral-100 hover:bg-neutral-200 text-neutral-600 border border-neutral-300 border-dashed px-4 py-3 rounded-xl font-semibold text-sm transition-colors"
                        >
                            <FaImage className="text-lg opacity-70" />
                            Tải ảnh lên thư viện
                        </button>
                    );
                }}
            </CldUploadWidget>
        </div>
    );
};

export default ImageUpload;
