library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

-- Banc de test commun aux deux détecteurs (flux du cours : 001101100101010100)
entity det_tb is end det_tb;

architecture sim of det_tb is
  signal CLK_TB : std_logic := '0';
  signal reset_TB, din_TB : std_logic := '0';
  signal z_mealy, z_moore : std_logic;
  constant FLUX : std_logic_vector(0 to 17) := "001101100101010100";
begin
  DUT1 : entity work.det_mealy port map (CLK => CLK_TB, RESET => reset_TB, din => din_TB, dout => z_mealy);
  DUT2 : entity work.det_moore port map (CLK => CLK_TB, RESET => reset_TB, din => din_TB, dout => z_moore);

  -- process pour la création du signal CLK (période 10 ns)
  clk_proc : process
  begin
    CLK_TB <= '0'; wait for 5 ns;
    CLK_TB <= '1'; wait for 5 ns;
  end process;

  -- process pour la création du signal reset
  reset_proc : process
  begin
    reset_TB <= '1'; wait for 12 ns;
    reset_TB <= '0'; wait;
  end process;

  -- process pour la création du signal din, et comptage des détections
  din_proc : process
    variable n_mealy, n_moore : integer := 0;
  begin
    wait until falling_edge(reset_TB);
    for i in FLUX'range loop
      wait until falling_edge(CLK_TB);
      din_TB <= FLUX(i);
      wait for 1 ns;
      if z_mealy = '1' then n_mealy := n_mealy + 1; end if;   -- Mealy : réagit à l'entrée courante
      wait until rising_edge(CLK_TB); wait for 1 ns;
      if z_moore = '1' then n_moore := n_moore + 1; end if;   -- Moore : un cycle plus tard
    end loop;
    wait until rising_edge(CLK_TB); wait for 1 ns;
    if z_moore = '1' then n_moore := n_moore + 1; end if;
    assert n_mealy = 4 and n_moore = 4 report "nombre de détections faux" severity error;
    report "détecteurs : Mealy " & integer'image(n_mealy) & ", Moore " & integer'image(n_moore) & " : OK";
    wait;
  end process;
end sim;
