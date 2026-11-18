library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

entity bascule_d is
  port (D, CLK, RST : in  std_logic;
        Q           : out std_logic);
end bascule_d;

architecture Behavioral of bascule_d is
begin
  process (CLK, RST)
  begin
    if RST = '1' then                       -- remise à zéro asynchrone
      Q <= '0';
    elsif rising_edge(CLK) then             -- front montant
      Q <= D;
    end if;
  end process;
end Behavioral;
