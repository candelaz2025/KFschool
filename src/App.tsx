import React, { useEffect, useState } from 'react';
import { Snowflake } from 'lucide-react';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { HeroAndIntro } from './components/HeroAndIntro';
import { Kids3DShowcase } from './components/Kids3DShowcase';
import { WhoWeAreAndCurriculum } from './components/WhoWeAreAndCurriculum';
import { CoreValuesAndTeachers } from './components/CoreValuesAndTeachers';
import { AdmissionAndAgeRange } from './components/AdmissionAndAgeRange';
import { CalendarAndContact } from './components/CalendarAndContact';
import {
  CareSafetyAndProgrammeSection,
  CommunityAndServeSection,
  WelcomeAndStorySection,
} from './components/OfficialSections';
import { SnowfallCanvas } from './components/SnowfallCanvas';
import { MemberPortalModal } from './components/MemberPortalModal';
import { AdminDashboard } from './components/AdminDashboard';
import { FloatingMascotChat } from './components/FloatingMascotChat';

const AppShell: React.FC = () => {
  const { settings, lang } = useLanguage();
  const [snowEnabled, setSnowEnabled] = useState(settings.snowEnabledDefault);
  const [memberOpen, setMemberOpen] = useState(false);
  const [adminCmsOpen, setAdminCmsOpen] = useState(false);

  useEffect(() => {
    setSnowEnabled(settings.snowEnabledDefault);
  }, [settings.snowEnabledDefault]);

  const announcement = settings.announcementEnabled ? settings.announcementText[lang] : '';

  return (
    <div className="min-h-screen flex flex-col">
      <SnowfallCanvas enabled={snowEnabled} />
      <Navbar
        onOpenMember={() => setMemberOpen(true)}
        onOpenAdminCms={() => setAdminCmsOpen(true)}
      />

      {announcement && (
        <div className="mt-16 sm:mt-[66px] bg-gradient-to-r from-[#00958C] via-[#2397C8] to-[#1C538A] text-white text-center text-xs sm:text-sm font-semibold py-2 px-4">
          {announcement}
        </div>
      )}

      <main className="flex-1">
        <HeroAndIntro />
        {settings.show3DKids && <Kids3DShowcase />}
        <WelcomeAndStorySection />
        <WhoWeAreAndCurriculum />
        <CareSafetyAndProgrammeSection />
        <CoreValuesAndTeachers />
        <AdmissionAndAgeRange />
        <CommunityAndServeSection />
        <CalendarAndContact />
      </main>

      {/* Modals */}
      <MemberPortalModal
        open={memberOpen}
        onClose={() => setMemberOpen(false)}
        onOpenAdminCms={() => setAdminCmsOpen(true)}
      />
      <AdminDashboard open={adminCmsOpen} onClose={() => setAdminCmsOpen(false)} />

      {/* Floating Snow Toggle Button (bottom-left, hidden inside Admin Dashboard) */}
      {!adminCmsOpen && (
        <button
          type="button"
          onClick={() => setSnowEnabled((prev) => !prev)}
          title={snowEnabled ? 'Turn off snow' : 'Turn on snow'}
          className={`fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-bold shadow-lg border transition-all cursor-pointer ${
            snowEnabled
              ? 'bg-[#1C538A]/90 text-white border-sky-300/50 hover:bg-[#1C538A]'
              : 'bg-white/95 text-slate-600 border-slate-200 hover:bg-sky-50'
          }`}
        >
          <Snowflake
            className={`w-4 h-4 ${snowEnabled ? 'text-[#80CCE4] animate-spin' : 'text-slate-400'}`}
            style={{ animationDuration: '8s' }}
          />
          <span>{snowEnabled ? 'Snow ON' : 'Snow OFF'}</span>
        </button>
      )}

      {/* AI Floating Icon Mascot Chat (bottom-right, with LINE OA & Facebook Page quick links) */}
      <FloatingMascotChat hidden={adminCmsOpen} />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AuthProvider>
        <AppShell />
      </AuthProvider>
    </LanguageProvider>
  );
};

export default App;
