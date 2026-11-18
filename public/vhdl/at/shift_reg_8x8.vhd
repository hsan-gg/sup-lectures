library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

-- entrée 8 bits, quatre sorties de 8 bits ; RESET asynchrone force tout à 0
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
      r0 <= (others => '0');  r1 <= (others => '0');
      r2 <= (others => '0');  r3 <= (others => '0');
    elsif rising_edge(CLK) then
      r0 <= DIN;  r1 <= r0;  r2 <= r1;  r3 <= r2;   -- chaque étage mémorise le précédent
    end if;
  end process;
  Q0 <= r0;  Q1 <= r1;  Q2 <= r2;  Q3 <= r3;
end Behavioral;
