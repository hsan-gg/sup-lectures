library IEEE;
use IEEE.STD_LOGIC_1164.ALL;
use IEEE.NUMERIC_STD.ALL;

entity add_4bit is
  port (A, B : in  std_logic_vector(3 downto 0);
        S    : out std_logic_vector(4 downto 0));   -- 5 bits : retenue incluse
end add_4bit;

architecture Behavioral of add_4bit is
begin
  -- on étend les opérandes à 5 bits pour garder la retenue
  S <= std_logic_vector(resize(unsigned(A), 5) + resize(unsigned(B), 5));
end Behavioral;

library IEEE;
use IEEE.STD_LOGIC_1164.ALL;
use IEEE.NUMERIC_STD.ALL;

entity mult_2x2 is
  port (A, B : in  std_logic_vector(1 downto 0);
        P    : out std_logic_vector(3 downto 0));
end mult_2x2;

architecture Behavioral of mult_2x2 is
begin
  P <= std_logic_vector(unsigned(A) * unsigned(B));   -- 2 bits x 2 bits = 4 bits
end Behavioral;
