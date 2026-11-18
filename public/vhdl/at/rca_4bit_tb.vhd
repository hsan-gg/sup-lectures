library IEEE;
use IEEE.STD_LOGIC_1164.ALL;
use IEEE.NUMERIC_STD.ALL;
use STD.TEXTIO.ALL;

-- Lit « A B » (deux entiers de 0 à 15 par ligne) dans input_file.txt
-- et écrit « A B A+B » dans output_file.txt
entity rca_4bit_tb is end rca_4bit_tb;

architecture sim of rca_4bit_tb is
  signal A, B : std_logic_vector(3 downto 0) := (others => '0');
  signal S    : std_logic_vector(3 downto 0);
  signal Cin  : std_logic := '0';
  signal Cout : std_logic;
begin
  DUT : entity work.rca_4bit port map (A => A, B => B, Cin => Cin, S => S, Cout => Cout);

  stimulus : process
    file fin  : text open read_mode  is "input_file.txt";
    file fout : text open write_mode is "output_file.txt";
    variable l_in, l_out : line;
    variable x, y : integer;
  begin
    while not endfile(fin) loop
      readline(fin, l_in);
      read(l_in, x);
      read(l_in, y);
      A <= std_logic_vector(to_unsigned(x, 4));
      B <= std_logic_vector(to_unsigned(y, 4));
      wait for 10 ns;
      assert to_integer(unsigned(Cout & S)) = x + y report "addition fausse" severity error;
      write(l_out, x); write(l_out, string'(" "));
      write(l_out, y); write(l_out, string'(" "));
      write(l_out, to_integer(unsigned(Cout & S)));
      writeline(fout, l_out);
    end loop;
    report "rca_4bit : OK";
    wait;
  end process;
end sim;
