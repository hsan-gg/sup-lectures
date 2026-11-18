library IEEE;
use IEEE.STD_LOGIC_1164.ALL;
use IEEE.NUMERIC_STD.ALL;

entity full_add_tb is end full_add_tb;

architecture sim of full_add_tb is
  signal A, B, Cin, S, Cout : std_logic := '0';
begin
  uut : entity work.full_add port map (A => A, B => B, Cin => Cin, S => S, Cout => Cout);

  stim : process
    variable v : unsigned(2 downto 0);
    variable total : integer;
  begin
    for i in 0 to 7 loop                       -- table de vérité complète
      v := to_unsigned(i, 3);
      A <= v(2); B <= v(1); Cin <= v(0);
      wait for 10 ns;
      total := to_integer(v(2 downto 2)) + to_integer(v(1 downto 1)) + to_integer(v(0 downto 0));
      assert to_integer(unsigned'("" & S)) = total mod 2 report "somme fausse" severity error;
      assert to_integer(unsigned'("" & Cout)) = total / 2 report "retenue fausse" severity error;
    end loop;
    report "full_add : OK";
    wait;
  end process;
end sim;
