library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

entity tb_half_adder is
  -- pas de ports : c'est un banc de test
end tb_half_adder;

architecture behavior of tb_half_adder is
  component half_add
    port (A, B : in std_logic; S, C : out std_logic);
  end component;
  signal A_tb, B_tb : std_logic := '0';
  signal SUM_tb, CARRY_tb : std_logic;
begin
  uut : half_add port map (A => A_tb, B => B_tb, S => SUM_tb, C => CARRY_tb);

  stim_proc : process
  begin
    A_tb <= '0'; B_tb <= '0'; wait for 10 ns;
    assert SUM_tb = '0' and CARRY_tb = '0' report "00" severity error;
    A_tb <= '0'; B_tb <= '1'; wait for 10 ns;
    assert SUM_tb = '1' and CARRY_tb = '0' report "01" severity error;
    A_tb <= '1'; B_tb <= '0'; wait for 10 ns;
    assert SUM_tb = '1' and CARRY_tb = '0' report "10" severity error;
    A_tb <= '1'; B_tb <= '1'; wait for 10 ns;
    assert SUM_tb = '0' and CARRY_tb = '1' report "11" severity error;
    report "TB half adder termine";
    wait;                      -- fin de la simulation
  end process;
end behavior;
