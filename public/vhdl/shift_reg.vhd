library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

-- registre à décalage à droite, 4 bits : entrée série SI, sorties parallèles Q
entity shift_r is
  port (SI, CLK, RST : in  std_logic;
        Q            : out std_logic_vector(3 downto 0));
end shift_r;

architecture Behavioral of shift_r is
  signal r : std_logic_vector(3 downto 0) := (others => '0');
begin
  process (CLK, RST)
  begin
    if RST = '1' then
      r <= (others => '0');
    elsif rising_edge(CLK) then
      r <= SI & r(3 downto 1);              -- décalage à droite
    end if;
  end process;
  Q <= r;
end Behavioral;

library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

entity shift_l is
  port (SI, CLK, RST : in  std_logic;
        Q            : out std_logic_vector(3 downto 0));
end shift_l;

architecture Behavioral of shift_l is
  signal r : std_logic_vector(3 downto 0) := (others => '0');
begin
  process (CLK, RST)
  begin
    if RST = '1' then
      r <= (others => '0');
    elsif rising_edge(CLK) then
      r <= r(2 downto 0) & SI;              -- décalage à gauche
    end if;
  end process;
  Q <= r;
end Behavioral;

library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

-- entrée 8 bits, quatre sorties de 8 bits (chaque étage mémorise l'étage précédent)
entity shift_reg_8x8 is
  port (CLK, RESET : in  std_logic;
        DIN        : in  std_logic_vector(7 downto 0);
        Q0, Q1, Q2, Q3 : out std_logic_vector(7 downto 0));
end shift_reg_8x8;

architecture Behavioral of shift_reg_8x8 is
  signal r0, r1, r2, r3 : std_logic_vector(7 downto 0);
begin
  process (CLK, RESET)
  begin
    if RESET = '1' then
      r0 <= (others => '0'); r1 <= (others => '0');
      r2 <= (others => '0'); r3 <= (others => '0');
    elsif rising_edge(CLK) then
      r0 <= DIN; r1 <= r0; r2 <= r1; r3 <= r2;
    end if;
  end process;
  Q0 <= r0; Q1 <= r1; Q2 <= r2; Q3 <= r3;
end Behavioral;
