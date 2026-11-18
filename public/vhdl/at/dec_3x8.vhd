library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

-- décodeur 3 vers 8 à partir de deux décodeurs 2 vers 4
entity dec_3x8 is
  port (G     : in  std_logic;
        e_in  : in  std_logic_vector(2 downto 0);
        s_out : out std_logic_vector(7 downto 0));
end dec_3x8;

architecture Structural of dec_3x8 is
  signal g_low, g_high : std_logic;
begin
  g_low  <= G or e_in(2);          -- premier décodeur validé si e_in(2) = 0
  g_high <= G or (not e_in(2));    -- second décodeur validé si e_in(2) = 1
  D0 : entity work.dec_2x4 port map (G => g_low,  e_in => e_in(1 downto 0), s_out => s_out(3 downto 0));
  D1 : entity work.dec_2x4 port map (G => g_high, e_in => e_in(1 downto 0), s_out => s_out(7 downto 4));
end Structural;
