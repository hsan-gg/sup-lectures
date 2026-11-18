library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

-- registre à décalage à droite sur 4 bascules D (front montant)
entity shift_r is
  port (CLK, RST, SI : in  std_logic;
        Q            : out std_logic_vector(3 downto 0));
end shift_r;

architecture Structural of shift_r is
  component bascule_d
    port (D, CLK, RST : in std_logic; Q : out std_logic);
  end component;
  signal q_int : std_logic_vector(3 downto 0);
begin
  FF3 : bascule_d port map (D => SI,        CLK => CLK, RST => RST, Q => q_int(3));
  FF2 : bascule_d port map (D => q_int(3),  CLK => CLK, RST => RST, Q => q_int(2));
  FF1 : bascule_d port map (D => q_int(2),  CLK => CLK, RST => RST, Q => q_int(1));
  FF0 : bascule_d port map (D => q_int(1),  CLK => CLK, RST => RST, Q => q_int(0));
  Q <= q_int;
end Structural;
