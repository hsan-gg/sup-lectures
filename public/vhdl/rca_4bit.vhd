library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

entity rca_4bit is
  port (A, B : in  std_logic_vector(3 downto 0);
        Cin  : in  std_logic;
        S    : out std_logic_vector(3 downto 0);
        Cout : out std_logic);
end rca_4bit;

architecture Structural of rca_4bit is
  component full_add
    port (A, B, Cin : in std_logic; S, Cout : out std_logic);
  end component;
  signal c : std_logic_vector(4 downto 0);   -- c(0) = Cin, c(4) = Cout
begin
  c(0) <= Cin;
  gen : for i in 0 to 3 generate
    FA : full_add port map (A => A(i), B => B(i), Cin => c(i), S => S(i), Cout => c(i + 1));
  end generate;
  Cout <= c(4);
end Structural;
