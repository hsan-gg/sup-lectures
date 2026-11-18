library IEEE;
use IEEE.STD_LOGIC_1164.ALL;
use IEEE.NUMERIC_STD.ALL;
use STD.TEXTIO.ALL;

-- Teste bascule D, registres 4 bits et registre 8x8 (valeurs lues dans input_file.txt)
entity shift_tb is end shift_tb;

architecture sim of shift_tb is
  signal CLK : std_logic := '0';
  signal RST, D, QD, SI : std_logic := '0';
  signal QR, QL : std_logic_vector(3 downto 0);
  signal DIN, O0, O1, O2, O3 : std_logic_vector(7 downto 0) := (others => '0');
begin
  CLK <= not CLK after 5 ns;                       -- horloge de période 10 ns

  BD  : entity work.bascule_d     port map (D, CLK, RST, QD);
  SR  : entity work.shift_r       port map (CLK, RST, SI, QR);
  SL  : entity work.shift_l       port map (CLK, RST, SI, QL);
  R88 : entity work.shift_reg_8x8 port map (CLK, RST, DIN, O0, O1, O2, O3);

  stim : process
    file fin  : text open read_mode  is "input8_file.txt";
    file fout : text open write_mode is "output_file.txt";
    variable l_in, l_out : line;
    variable v : integer;
    type tab is array (0 to 3) of integer;
    variable hist : tab := (0, 0, 0, 0);
  begin
    RST <= '1'; wait for 12 ns; RST <= '0';
    -- bascule D
    D <= '1'; wait until rising_edge(CLK); wait for 1 ns; assert QD = '1' report "bascule D" severity error;
    D <= '0'; wait until rising_edge(CLK); wait for 1 ns; assert QD = '0' report "bascule D" severity error;
    -- registres 4 bits : on injecte 1, 0, 1, 1
    RST <= '1'; wait for 1 ns; RST <= '0'; wait until falling_edge(CLK);
    for i in 0 to 3 loop
      if i = 1 then SI <= '0'; else SI <= '1'; end if;
      wait until rising_edge(CLK);
    end loop;
    wait for 1 ns;
    assert QR = "1101" report "décalage à droite faux" severity error;
    assert QL = "1011" report "décalage à gauche faux" severity error;
    -- registre 8x8 : valeurs lues dans le fichier
    wait until falling_edge(CLK);
    while not endfile(fin) loop
      readline(fin, l_in);
      read(l_in, v);
      DIN <= std_logic_vector(to_unsigned(v, 8));
      wait until rising_edge(CLK); wait for 1 ns;
      hist := (v, hist(0), hist(1), hist(2));
      assert to_integer(unsigned(O0)) = hist(0) and to_integer(unsigned(O1)) = hist(1)
         and to_integer(unsigned(O2)) = hist(2) and to_integer(unsigned(O3)) = hist(3)
         report "registre 8x8 faux" severity error;
      write(l_out, to_integer(unsigned(O0))); write(l_out, string'(" "));
      write(l_out, to_integer(unsigned(O1))); write(l_out, string'(" "));
      write(l_out, to_integer(unsigned(O2))); write(l_out, string'(" "));
      write(l_out, to_integer(unsigned(O3)));
      writeline(fout, l_out);
      wait until falling_edge(CLK);
    end loop;
    RST <= '1'; wait for 1 ns;
    assert O0 = x"00" and O3 = x"00" report "reset asynchrone faux" severity error;
    report "bascule D, registres : OK";
    wait;
  end process;
end sim;
