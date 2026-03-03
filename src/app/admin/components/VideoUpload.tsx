"use client";

import { CldUploadWidget } from "next-cloudinary";
import { FaTrash, FaVideo } from "react-icons/fa";

type Props = {
    value?: string | null;
    onChange: (url: string) => void;
    onRemove: () => void;
};

export default function VideoUpload({ value, onChange, onRemove }: Props) {
    const onUpload = (result: any) => {
        const url = result?.info?.secure_url;
        if (typeof url === "string" && url.length > 0) onChange(url);
    };

    return (
        <div className="space-y-3">
            {value ? (
                <div className="rounded-2xl border border-neutral-200 overflow-hidden bg-neutral-900 relative">
                    <video src={value} controls className="w-full h-[220px] object-contain" />
                    <button
                        type="button"
                        onClick={onRemove}
                        className="absolute top-3 right-3 bg-red-500 hover:bg-red-600 text-white p-2 rounded-full shadow-sm transition-colors"
                        aria-label="Xóa video"
                    >
                        <FaTrash className="w-3 h-3" />
                    </button>
                </div>
            ) : (
                <div className="rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 p-6 flex items-center gap-3 text-neutral-600">
                    <FaVideo className="opacity-70" />
                    <div>
                        <p className="text-sm font-semibold">Chưa có video demo</p>
                        <p className="text-[11px] text-neutral-500">Bạn có thể upload video lên Cloudinary hoặc dán URL thủ công.</p>
                    </div>
                </div>
            )}

            <CldUploadWidget
                onSuccess={onUpload}
                uploadPreset="car_showroom"
                options={{
                    maxFiles: 1,
                    resourceType: "video",
                    clientAllowedFormats: ["mp4", "mov", "webm", "mkv"],
                }}
            >
                {({ open }) => {
                    const onClick = (e: React.MouseEvent<HTMLButtonElement>) => {
                        e.preventDefault();
                        open();
                    };
                    return (
                        <button
                            type="button"
                            onClick={onClick}
                            className="flex items-center gap-2 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 border border-neutral-300 border-dashed px-4 py-3 rounded-xl font-semibold text-sm transition-colors"
                        >
                            <FaVideo className="text-base opacity-70" />
                            Tải video demo lên Cloudinary
                        </button>
                    );
                }}
            </CldUploadWidget>
        </div>
    );
}

