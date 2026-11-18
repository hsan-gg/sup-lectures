library IEEE;
use IEEE.STD_LOGIC_1164.ALL;
use IEEE.NUMERIC_STD.ALL;

-- multiplexeur 4 vers 1, deux écritures équivalentes
entity mux4_when is
  port (E : in std_logic_vector(3 downto 0); sel : in std_logic_vector(1 downto 0); S : out std_logic);
end mux4_when;
architecture A of mux4_when is
begin
  S <= E(0) when sel = "00" else
       E(1) when sel = "01" else
       E(2) when sel = "10" else
       E(3);
end A;

library IEEE;
use IEEE.STD_LOGIC_1164.ALL;
entity mux4_case is
  port (E : in std_logic_vector(3 downto 0); sel : in std_logic_vector(1 downto 0); S : out std_logic);
end mux4_case;
architecture A of mux4_case is
begin
  process (E, sel)
  begin
    case sel is
      when "00"   => S <= E(0);
      when "01"   => S <= E(1);
      when "10"   => S <= E(2);
      when others => S <= E(3);     -- others obligatoire (std_logic a 9 valeurs)
    end case;
  end process;
end A;

library IEEE;
use IEEE.STD_LOGIC_1164.ALL;
-- OU exclusif générique sur N bits
entity xor_n is
  generic (N : integer := 4);
  port (A, B : in std_logic_vector(N - 1 downto 0);
        S    : out std_logic_vector(N - 1 downto 0));
end xor_n;
architecture A of xor_n is
begin
  S <= A xor B;
end A;

library IEEE;
use IEEE.STD_LOGIC_1164.ALL;
use IEEE.NUMERIC_STD.ALL;
-- additionneur 8 bits avec retenue : on étend les opérandes à 9 bits
entity add8 is
  port (A, B : in std_logic_vector(7 downto 0); S : out std_logic_vector(8 downto 0));
end add8;
architecture A of add8 is
begin
  S <= std_logic_vector(('0' & unsigned(A)) + ('0' & unsigned(B)));
end A;

library IEEE;
use IEEE.STD_LOGIC_1164.ALL;
-- signal et variable : ce que voit chaque instruction
entity sigvar is
  port (CLK : in std_logic; X : in std_logic; Qs, Qv : out std_logic_vector(1 downto 0));
end sigvar;
architecture A of sigvar is
  signal s1, s2 : std_logic := '0';
begin
  process (CLK)
    variable v1, v2 : std_logic := '0';
  begin
    if rising_edge(CLK) then
      s1 <= X;  s2 <= s1;        -- signaux : s2 reçoit l'ANCIENNE valeur de s1
      v1 := X;  v2 := v1;        -- variables : v2 reçoit déjà la NOUVELLE valeur de v1
      Qs <= s2 & s1;
      Qv <= v2 & v1;
    end if;
  end process;
end A;

library IEEE;
use IEEE.STD_LOGIC_1164.ALL;
use IEEE.NUMERIC_STD.ALL;
entity tb_ch4 is end tb_ch4;
architecture sim of tb_ch4 is
  signal e : std_logic_vector(3 downto 0); signal sel : std_logic_vector(1 downto 0); signal s_w, s_c : std_logic;
  signal xa, xb, xs : std_logic_vector(5 downto 0); signal xa4, xb4, xs4 : std_logic_vector(3 downto 0);
  signal a8, b8 : std_logic_vector(7 downto 0); signal s9 : std_logic_vector(8 downto 0);
  signal clk : std_logic := '0'; signal x : std_logic := '0'; signal qs, qv : std_logic_vector(1 downto 0);
begin
  clk <= not clk after 5 ns;
  M1 : entity work.mux4_when port map (e, sel, s_w);
  M2 : entity work.mux4_case port map (e, sel, s_c);
  X6 : entity work.xor_n generic map (N => 6) port map (xa, xb, xs);
  X4 : entity work.xor_n port map (xa4, xb4, xs4);
  AD : entity work.add8 port map (a8, b8, s9);
  SV : entity work.sigvar port map (clk, x, qs, qv);
  process begin
    e <= "1010";
    for i in 0 to 3 loop
      sel <= std_logic_vector(to_unsigned(i, 2)); wait for 1 ns;
      assert s_w = e(i) and s_c = e(i) report "mux" severity failure;
    end loop;
    xa <= "101100"; xb <= "110110"; xa4 <= "1111"; xb4 <= "0101"; wait for 1 ns;
    assert xs = "011010" and xs4 = "1010" report "xor_n" severity failure;
    a8 <= x"FF"; b8 <= x"01"; wait for 1 ns; assert s9 = "100000000" report "add8 retenue" severity failure;
    a8 <= x"7F"; b8 <= x"01"; wait for 1 ns; assert s9 = "010000000" report "add8" severity failure;
    -- signal vs variable : on met X a 1 pendant plusieurs fronts
    x <= '1'; wait until rising_edge(clk); wait for 1 ns;     -- apres 1er front
    report "1er front  signaux Qs=" & to_string(qs) & "  variables Qv=" & to_string(qv);
    wait until rising_edge(clk); wait for 1 ns;
    report "2e front   signaux Qs=" & to_string(qs) & "  variables Qv=" & to_string(qv);
    report "CH4 OK";
    wait;
  end process;
end sim;
