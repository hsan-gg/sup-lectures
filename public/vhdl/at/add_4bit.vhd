library IEEE;
use IEEE.STD_LOGIC_1164.ALL;
use IEEE.NUMERIC_STD.ALL;

entity add_4bit is
  port (A, B : in  std_logic_vector(3 downto 0);
        S    : out std_logic_vector(4 downto 0));   -- 5 bits : la retenue est conservée
end add_4bit;

architecture Behavioral of add_4bit is
begin
  S <= std_logic_vector(resize(unsigned(A), 5) + resize(unsigned(B), 5));
end Behavioral;
