library IEEE;
use IEEE.STD_LOGIC_1164.ALL;
use IEEE.NUMERIC_STD.ALL;

entity count_8_tb is end count_8_tb;

architecture sim of count_8_tb is
  signal CLK : std_logic := '0';
  signal RST : std_logic := '1';
  signal Q   : std_logic_vector(2 downto 0);
begin
  CLK <= not CLK after 5 ns;
  DUT : entity work.count_8 port map (CLK => CLK, RST => RST, Q => Q);

  process
  begin
    wait for 12 ns;  RST <= '0';
    wait for 1 ns;
    assert Q = "000" report "reset faux" severity error;
    for i in 1 to 9 loop                         -- 9 fronts descendants : 1, 2, ..., 7, 0, 1
      wait until falling_edge(CLK); wait for 1 ns;
      assert to_integer(unsigned(Q)) = i mod 8 report "comptage faux" severity error;
    end loop;
    report "count_8 : OK";
    wait;
  end process;
end sim;
