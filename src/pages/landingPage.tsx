import React, { useCallback, useRef, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import PraxiLogo from '../components/praxiLogo';
import PageContainer from '../components/pageContainer';
import HeaderRow from '../components/headerRow';
import DropdownMenu from '../components/dropdownMenu';
import {Button, BlackButton, DashedButton} from '../components/buttons';
import MenuButton from '../components/menuButton';
import SmileSection from '../components/slides/smileSection';
import FieldSection from '../components/slides/fieldSection';
import RentgenSection from '../components/slides/rentgenSection';
import RegistrationSlide from '../components/slides/registrationSlide';
import MapSlide from '../components/slides/mapSlide';
import CustomFooter from '../components/customFooter';
import ContactSection from '../components/slides/contactSection';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const kontaktRef = useRef<HTMLDivElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const [showDropdownMenu, setShowDropdownMenu] = useState<boolean>(false)

  const scrollToTop = useCallback(() => {
    setShowDropdownMenu(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const goToCennik = useCallback(() => {
    setShowDropdownMenu(false)
    navigate('/praxident/cennik')
  }, [navigate])

  const scrollToSection = useCallback(() => {
    setShowDropdownMenu(false)
    kontaktRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [])

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowDropdownMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);


  return (
    <PageContainer>
      <HeaderRow>
        <PraxiLogo alt='praxident-logo' />
        <nav className="hidden xl:flex items-center gap-2">
          <Button onClick={scrollToTop}>START</Button>
          <DashedButton onClick={goToCennik}>ZABIEGI</DashedButton>
          <BlackButton onClick={scrollToSection}>KONTAKT</BlackButton>
        </nav>
        <MenuButton onClick={() => setShowDropdownMenu(!showDropdownMenu)}/>
        {showDropdownMenu && (
          <DropdownMenu ref={menuRef} relativeY={50}>
            <Button onClick={scrollToTop}>START</Button>
            <DashedButton onClick={goToCennik}>ZABIEGI</DashedButton>
            <BlackButton onClick={scrollToSection}>KONTAKT</BlackButton>
          </DropdownMenu>
        )}
      </HeaderRow>
      <div className={'w-full overflow-hidden'}>
        <div>
          <SmileSection/>
          <FieldSection/>
          <RentgenSection/>
          <RegistrationSlide/>
          <MapSlide/>
          <div ref={kontaktRef}>
            <ContactSection/>
          </div>
        </div>
      </div>
      <CustomFooter/>
    </PageContainer>
  );
};



export default LandingPage;
