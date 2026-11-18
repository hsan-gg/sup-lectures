library IEEE;
use IEEE.STD_LOGIC_1164.ALL;
use IEEE.NUMERIC_STD.ALL;

entity mult_tb is end mult_tb;

architecture sim of mult_tb is
  signal A, B : std_logic_vector(1 downto 0) := "00";
  signal P    : std_logic_vector(3 downto 0);
  signal A4, B4 : std_logic_vector(3 downto 0) := (others => '0');
  signal S5   : std_logic_vector(4 downto 0);
begin
  M : entity work.mult_2x2 port map (A => A, B => B, P => P);
  N : entity work.add_4bit port map (A => A4, B => B4, S => S5);

  stim : process
  begin
    for x in 0 to 3 loop
      for y in 0 to 3 loop
        A <= std_logic_vector(to_unsigned(x, 2));
        B <= std_logic_vector(to_unsigned(y, 2));
        wait for 10 ns;
        assert to_integer(unsigned(P)) = x * y report "produit faux" severity error;
      end loop;
    end loop;
    for x in 0 to 15 loop
      for y in 0 to 15 loop
        A4 <= std_logic_vector(to_unsigned(x, 4));
        B4 <= std_logic_vector(to_unsigned(y, 4));
        wait for 10 ns;
        assert to_integer(unsigned(S5)) = x + y report "somme fausse" severity error;
      end loop;
    end loop;
    report "add_4bit et mult_2x2 : OK";
    wait;
  end process;
end sim;
