library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

entity half_add is
  port (A, B : in  std_logic;
        S, C : out std_logic);
end half_add;

architecture Behavioral of half_add is
begin
  S <= A xor B;   -- somme
  C <= A and B;   -- retenue
end Behavioral;
