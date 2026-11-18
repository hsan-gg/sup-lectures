library IEEE;
use IEEE.STD_LOGIC_1164.ALL;
use IEEE.NUMERIC_STD.ALL;

entity dec_tb is end dec_tb;

architecture sim of dec_tb is
  signal G : std_logic := '0';
  signal e2 : std_logic_vector(1 downto 0) := "00";
  signal e3 : std_logic_vector(2 downto 0) := "000";
  signal s4 : std_logic_vector(3 downto 0);
  signal s8 : std_logic_vector(7 downto 0);
begin
  D24 : entity work.dec_2x4 port map (G, e2, s4);
  D38 : entity work.dec_3x8 port map (G, e3, s8);

  process
  begin
    for i in 0 to 3 loop
      e2 <= std_logic_vector(to_unsigned(i, 2)); wait for 10 ns;
      assert s4 = std_logic_vector(shift_left(to_unsigned(1, 4), i)) report "dec_2x4 faux" severity error;
    end loop;
    for i in 0 to 7 loop
      e3 <= std_logic_vector(to_unsigned(i, 3)); wait for 10 ns;
      assert s8 = std_logic_vector(shift_left(to_unsigned(1, 8), i)) report "dec_3x8 faux" severity error;
    end loop;
    G <= '1'; wait for 10 ns;
    assert s4 = "0000" and s8 = x"00" report "G = 1 doit éteindre toutes les sorties" severity error;
    report "décodeurs : OK";
    wait;
  end process;
end sim;
