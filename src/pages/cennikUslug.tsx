import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageContainer from '../components/pageContainer';
import TextLabel from '../components/textLabel';
import CustomFooter from '../components/customFooter';
import HeaderRow from '../components/headerRow';
import PraxiLogo from '../components/praxiLogo';
import { Button, BlackButton, DashedButton } from '../components/buttons';
import MenuButton from '../components/menuButton';
import DropdownMenu from '../components/dropdownMenu';


interface containerProps{
  children: React.ReactNode,
  className?: string
}

const Table: React.FC<containerProps> = ({children}) => {
  return (
  <table className='w-11/12'>
    {children}
  </table>
  )
}

const TableLabel: React.FC<containerProps> = ({children}) => {
  return (
  <div className='
  text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl 2xl:text-6xl
  mb-6 xs:mb-8 sm:mb-12 md:mb-14 lg:mb-18  2xl:mb-18 
  ml-4 xs:ml-6 sm:ml-8 md:ml-12 lg:ml-16 xl:ml-16 2xl:ml-20
  font-light'>
    {children}
  </div>
  )
}

const Cell: React.FC<containerProps> = ({children, className}) => {
  return (
  <td className={`border border-black font-light
  text-md xs:text-lg sm:text-xl md:text-2xl lg:text-3xl
  text-center 
  p-2 xs:p-2 sm:p-3 md:p-6
  w-1/2
  ${className}
  `}>
    {children}
  </td>
  )
}

const TableContainer: React.FC<containerProps> = ({children, className}) => {
  return (
  <div className='mb-12 xs:mb-16 sm:mb-32 md:mb-52 xl:mb-64'>
    {children}
  </div>
  )
}

const SubTableContainer: React.FC<containerProps> = ({children, className}) => {
  return (
    <div className='flex justify-center'>
      {children}
    </div>
  )
}


const CennikUslug: React.FC = () => {
  const navigate = useNavigate()
  const menuRef = useRef<HTMLDivElement | null>(null);
  const [showDropdownMenu, setShowDropdownMenu] = useState<boolean>(false)

  const goHome = useCallback(() => {
    setShowDropdownMenu(false)
    navigate('/')
  }, [navigate])

  const goToCennik = useCallback(() => {
    setShowDropdownMenu(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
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
        <PraxiLogo alt='praxident-logo' onClick={goHome} />
        <nav className="hidden xl:flex items-center gap-2">
          <Button onClick={goHome}>START</Button>
          <DashedButton onClick={goToCennik}>ZABIEGI</DashedButton>
          <BlackButton onClick={goHome}>KONTAKT</BlackButton>
        </nav>
        <MenuButton onClick={() => setShowDropdownMenu(!showDropdownMenu)}/>
        {showDropdownMenu && (
          <DropdownMenu ref={menuRef} relativeY={50}>
            <Button onClick={goHome}>START</Button>
            <DashedButton onClick={goToCennik}>ZABIEGI</DashedButton>
            <BlackButton onClick={goHome}>KONTAKT</BlackButton>
          </DropdownMenu>
        )}
      </HeaderRow>
      <div className='flex items-center justify-center
        py-10 xs:py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28'>
        <TextLabel className={`
          text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl
          `}>CENNIK USŁUG</TextLabel>
      </div>
      <Wybielanie/>
      <StomatologiaDziecieca/>
      <Protetyka/>
      <CustomFooter/>
    </PageContainer>
  );
};

const Wybielanie: React.FC = () => {
  return (
  <TableContainer>
    <TableLabel>WYBIELANIE</TableLabel>
      <SubTableContainer>
        <Table>
          <tr>
            <Cell>WYBIELANIE ZĘBA MARTWEGO</Cell>
            <Cell>500</Cell>
          </tr>
          <tr>
            <Cell>WYBIELANIE METODĄ NAKŁADKOWĄ</Cell>
            <Cell>OD 900</Cell>
          </tr>
          <tr>
            <Cell>WYBIELANIE GABINETOWE</Cell>
            <Cell>2200</Cell>
          </tr>
        </Table>
      </SubTableContainer>
  </TableContainer>
  )
}

const StomatologiaDziecieca: React.FC = () => {
  return (
  <TableContainer>
    <TableLabel>STOMATOLOGIA DZIECIĘCA</TableLabel>
      <SubTableContainer>
        <Table>
          <tr>
            <Cell>WYPEŁNIENIE W ZĘBIE MLECZNYM</Cell>
            <Cell>150</Cell>
          </tr>
          <tr>
            <Cell>USUNIĘCIE ZĘBA MLECZNEGO</Cell>
            <Cell>100 </Cell>
          </tr>
          <tr>
            <Cell>LAKOWANIE</Cell>
            <Cell>100</Cell>
          </tr>
          <tr>
            <Cell>POSZERZONE LAKOWANIE</Cell>
            <Cell>200</Cell>
          </tr>
        </Table>
      </SubTableContainer>
  </TableContainer>
  )
}

const Protetyka: React.FC = () => {
  return (
  <TableContainer>
    <TableLabel>PROTETYKA</TableLabel>
      <SubTableContainer>
        <Table>
          <tr>
            <Cell>PROTEZA SZKIELETOWA</Cell>
            <Cell>2500-2700</Cell>
          </tr>
          <tr>
            <Cell>PROTEZA AKRONOWA</Cell>
            <Cell>2500-2700 </Cell>
          </tr>
          <tr>
            <Cell>PROTEZA AKRYLOWA CZĘŚCIOWA</Cell>
            <Cell>1200</Cell>
          </tr>
          <tr>
            <Cell>PROTEZA CAŁKOWITA</Cell>
            <Cell>2000</Cell>
          </tr>
          <tr>
            <Cell>KORONA PEŁNOCERAMICZNA - CERKON</Cell>
            <Cell>2000</Cell>
          </tr>
          <tr>
            <Cell>KORONA CERAMICZNA NA PODBUDOWIE METALOWEJ</Cell>
            <Cell>1200 </Cell>
          </tr>
          <tr>
            <Cell>MOST KOMPOZYTOWY NA WŁÓKNIE SZKLANYM</Cell>
            <Cell>900-1300</Cell>
          </tr>
          <tr>
            <Cell>LICÓWKA</Cell>
            <Cell>2000</Cell>
          </tr>
          <tr>
            <Cell>DEMONTAŻ KORONY</Cell>
            <Cell>100</Cell>
          </tr>
          <tr>
            <Cell>KORONA TYMCZASOWA</Cell>
            <Cell>200 </Cell>
          </tr>
          <tr>
            <Cell>PODŚCIELENIE PROTEZY</Cell>
            <Cell>500</Cell>
          </tr>
          <tr>
            <Cell>NAPRAWA PROTEZY</Cell>
            <Cell>OD 150</Cell>
          </tr>
          <tr>
            <Cell>DOSTAWIENIE ZĘBA DO PROTEZY</Cell>
            <Cell>150</Cell>
          </tr>
          <tr>
            <Cell>MOST PEŁNOCERAMICZNY (1 PUNKT)</Cell>
            <Cell>2400 </Cell>
          </tr>
          <tr>
            <Cell>MOST CERAMICZNY NA PODBUDOWIE METALOWEJ (1 PUNKT)</Cell>
            <Cell>1200</Cell>
          </tr>
          <tr>
            <Cell>MOST TYMCZASOWY</Cell>
            <Cell>400</Cell>
          </tr>
        </Table>
    </SubTableContainer>
  </TableContainer>
  )
}


export default CennikUslug;
