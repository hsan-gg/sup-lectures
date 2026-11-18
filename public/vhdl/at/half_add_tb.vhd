library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

entity half_add_tb is
  -- pas de ports : banc de test
end half_add_tb;

architecture sim of half_add_tb is
  signal A, B : std_logic := '0';
  signal S, C : std_logic;
begin
  uut : entity work.half_add port map (A => A, B => B, S => S, C => C);

  stim : process
  begin
    A <= '0'; B <= '0'; wait for 10 ns;
    assert S = '0' and C = '0' report "cas 00 faux" severity error;
    A <= '0'; B <= '1'; wait for 10 ns;
    assert S = '1' and C = '0' report "cas 01 faux" severity error;
    A <= '1'; B <= '0'; wait for 10 ns;
    assert S = '1' and C = '0' report "cas 10 faux" severity error;
    A <= '1'; B <= '1'; wait for 10 ns;
    assert S = '0' and C = '1' report "cas 11 faux" severity error;
    report "half_add : OK";
    wait;
  end process;
end sim;
