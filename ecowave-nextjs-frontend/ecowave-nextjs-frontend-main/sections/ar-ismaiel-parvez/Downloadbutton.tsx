'use client';
import { Download } from 'lucide-react';


type DownloadbuttonProps = {
    profileData: {
        button: {
            text: string;
            downloadUrl: string;
            iconSize: number;
        };
    };
};
const Downloadbutton = ({profileData}: DownloadbuttonProps) => {

    const handleDownload = () => {
        const link = document.createElement('a');
        link.href = profileData.button.downloadUrl;
        link.download = 'AR_Ismaiel_Parvez_Portfolio.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      };
    return (
        <div>
               {/* Download Button */}
        <button 
          onClick={handleDownload}
          className="flex items-center justify-center gap-2 bg-[#3DB246] hover:bg-green-700 text-white font-semibold text-[14px] py-3 px-8 rounded-lg transition-all w-full"
        >
          {profileData.button.text}
          <Download size={profileData.button.iconSize} />
        </button>
        </div>
    );
};

export default Downloadbutton;