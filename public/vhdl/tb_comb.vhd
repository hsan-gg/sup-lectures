library IEEE;
use IEEE.STD_LOGIC_1164.ALL;
use IEEE.NUMERIC_STD.ALL;

entity tb_comb is end tb_comb;

architecture sim of tb_comb is
  signal a1, b1, s1, c1, ci, s2, co2 : std_logic;
  signal a4, b4, s4 : std_logic_vector(3 downto 0);
  signal cin4, cout4 : std_logic;
  signal sn : std_logic_vector(4 downto 0);
  signal am, bm : std_logic_vector(1 downto 0);
  signal pm : std_logic_vector(3 downto 0);
begin
  ha  : entity work.half_add port map (a1, b1, s1, c1);
  fa  : entity work.full_add port map (a1, b1, ci, s2, co2);
  rca : entity work.rca_4bit port map (a4, b4, cin4, s4, cout4);
  addn: entity work.add_4bit port map (a4, b4, sn);
  mul : entity work.mult_2x2 port map (am, bm, pm);

  process
    variable n : integer;
  begin
    -- demi-additionneur et additionneur complet : table de vérité complète
    for i in 0 to 7 loop
      a1 <= '0'; b1 <= '0'; ci <= '0';
      if (i / 4) mod 2 = 1 then a1 <= '1'; end if;
      if (i / 2) mod 2 = 1 then b1 <= '1'; end if;
      if i mod 2 = 1 then ci <= '1'; end if;
      wait for 10 ns;
      n := ((i / 4) mod 2) + ((i / 2) mod 2);
      assert (to_integer(unsigned'("" & s1)) = n mod 2) and (to_integer(unsigned'("" & c1)) = n / 2) report "half_add faux" severity failure;
      n := n + (i mod 2);
      assert (to_integer(unsigned'("" & s2)) = n mod 2) and (to_integer(unsigned'("" & co2)) = n / 2) report "full_add faux" severity failure;
    end loop;
    -- additionneur 4 bits (rca) et numeric_std : tous les couples A, B, avec Cin = 0 et 1
    for x in 0 to 15 loop
      for y in 0 to 15 loop
        for c in 0 to 1 loop
          a4 <= std_logic_vector(to_unsigned(x, 4));
          b4 <= std_logic_vector(to_unsigned(y, 4));
          if c = 1 then cin4 <= '1'; else cin4 <= '0'; end if;
          wait for 1 ns;
          assert to_integer(unsigned(cout4 & s4)) = x + y + c report "rca_4bit faux" severity failure;
          if c = 0 then
            assert to_integer(unsigned(sn)) = x + y report "add_4bit faux" severity failure;
          end if;
        end loop;
      end loop;
    end loop;
    -- multiplieur 2x2
    for x in 0 to 3 loop
      for y in 0 to 3 loop
        am <= std_logic_vector(to_unsigned(x, 2));
        bm <= std_logic_vector(to_unsigned(y, 2));
        wait for 1 ns;
        assert to_integer(unsigned(pm)) = x * y report "mult_2x2 faux" severity failure;
      end loop;
    end loop;
    report "COMBINATOIRE OK";
    wait;
  end process;
end sim;
