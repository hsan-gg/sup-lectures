library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

entity full_add is
  port (A, B, Cin : in  std_logic;
        S, Cout   : out std_logic);
end full_add;

architecture Structural of full_add is
  component half_add
    port (A, B : in std_logic; S, C : out std_logic);
  end component;
  signal s1, c1, c2 : std_logic;
begin
  HA1 : half_add port map (A => A,  B => B,   S => s1, C => c1);
  HA2 : half_add port map (A => s1, B => Cin, S => S,  C => c2);
  Cout <= c1 or c2;
end Structural;
