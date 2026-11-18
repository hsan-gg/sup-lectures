library IEEE;
use IEEE.STD_LOGIC_1164.ALL;
use IEEE.NUMERIC_STD.ALL;

entity tb_seq is end tb_seq;

architecture sim of tb_seq is
  signal clk : std_logic := '0';
  signal rst, d, q_d, si : std_logic := '0';
  signal qr, ql : std_logic_vector(3 downto 0);
  signal din8 : std_logic_vector(7 downto 0) := (others => '0');
  signal o0, o1, o2, o3 : std_logic_vector(7 downto 0);
  signal cnt : std_logic_vector(2 downto 0);
  signal g : std_logic := '0';
  signal e2 : std_logic_vector(1 downto 0) := "00";
  signal s4 : std_logic_vector(3 downto 0);
  signal e3 : std_logic_vector(2 downto 0) := "000";
  signal s8 : std_logic_vector(7 downto 0);
  signal x, zmealy, zmoore : std_logic := '0';
begin
  clk <= not clk after 5 ns;
  FFD : entity work.bascule_d port map (d, clk, rst, q_d);
  SR  : entity work.shift_r   port map (si, clk, rst, qr);
  SL  : entity work.shift_l   port map (si, clk, rst, ql);
  S88 : entity work.shift_reg_8x8 port map (clk, rst, din8, o0, o1, o2, o3);
  C8  : entity work.count_8   port map (clk, rst, cnt);
  D24 : entity work.dec_2x4   port map (g, e2, s4);
  D38 : entity work.dec_3x8   port map (g, e3, s8);
  ME  : entity work.det_mealy port map (clk, rst, x, zmealy);
  MO  : entity work.det_moore port map (clk, rst, x, zmoore);

  process
    type vec is array (natural range <>) of std_logic;
    constant seq : std_logic_vector(0 to 17) := "001101100101010100";
    variable n_mealy, n_moore, exp_cnt, hits : integer := 0;
  begin
    rst <= '1'; wait for 12 ns; rst <= '0';
    -- bascule D : Q recopie D au front montant
    d <= '1'; wait until rising_edge(clk); wait for 1 ns; assert q_d = '1' report "bascule D" severity failure;
    d <= '0'; wait until rising_edge(clk); wait for 1 ns; assert q_d = '0' report "bascule D" severity failure;
    -- décalages 4 bits : on injecte 1,0,1,1
    rst <= '1'; wait for 1 ns; rst <= '0'; wait until falling_edge(clk);
    for i in 0 to 3 loop
      if i = 1 then si <= '0'; else si <= '1'; end if;
      wait until rising_edge(clk);
    end loop;
    wait for 1 ns;
    assert qr = "1101" report "shift_r : " & to_string(qr) severity failure;   -- premier bit injecté à droite
    assert ql = "1011" report "shift_l : " & to_string(ql) severity failure;
    -- registre 8x8
    din8 <= x"A5"; wait until rising_edge(clk); din8 <= x"3C"; wait until rising_edge(clk);
    din8 <= x"F0"; wait until rising_edge(clk); din8 <= x"11"; wait until rising_edge(clk); wait for 1 ns;
    assert o0 = x"11" and o1 = x"F0" and o2 = x"3C" and o3 = x"A5" report "shift_reg_8x8" severity failure;
    -- décodeurs : toutes les combinaisons
    for i in 0 to 3 loop
      e2 <= std_logic_vector(to_unsigned(i, 2)); wait for 1 ns;
      assert s4 = std_logic_vector(shift_left(to_unsigned(1, 4), i)) report "dec_2x4" severity failure;
    end loop;
    for i in 0 to 7 loop
      e3 <= std_logic_vector(to_unsigned(i, 3)); wait for 1 ns;
      assert s8 = std_logic_vector(shift_left(to_unsigned(1, 8), i)) report "dec_3x8" severity failure;
    end loop;
    g <= '1'; wait for 1 ns; assert s4 = "0000" and s8 = x"00" report "validation G" severity failure; g <= '0';
    -- compteur modulo 8 asynchrone : remise à zéro puis 9 fronts descendants
    rst <= '1'; wait for 1 ns; rst <= '0'; wait for 1 ns;
    assert cnt = "000" report "count_8 reset" severity failure;
    for i in 1 to 9 loop
      wait until falling_edge(clk); wait for 1 ns;
      assert to_integer(unsigned(cnt)) = i mod 8 report "count_8 : " & integer'image(i) severity failure;
    end loop;
    -- détecteurs de 101 sur le flux du cours (chevauchement permis)
    rst <= '1'; wait until rising_edge(clk); wait for 1 ns; rst <= '0';
    for i in 0 to 17 loop
      wait until falling_edge(clk);
      x <= seq(i);
      wait for 1 ns;
      if zmealy = '1' then n_mealy := n_mealy + 1; end if;   -- sortie de Mealy : vue avant le front, avec l'entrée courante
      wait until rising_edge(clk); wait for 1 ns;
      if zmoore = '1' then n_moore := n_moore + 1; end if;   -- sortie de Moore : un cycle plus tard
    end loop;
    wait until rising_edge(clk); wait for 1 ns;
    if zmoore = '1' then n_moore := n_moore + 1; end if;
    report "Mealy : " & integer'image(n_mealy) & " detections, Moore : " & integer'image(n_moore);
    assert n_mealy = 4 and n_moore = 4 report "nombre de detections" severity failure;
    report "SEQUENTIEL OK";
    wait;
  end process;
end sim;
