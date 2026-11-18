library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

-- bascule JK sensible au front descendant, remise à zéro asynchrone
entity jk_ff is
  port (J, K, CLK, RST : in  std_logic;
        Q              : out std_logic);
end jk_ff;

architecture Behavioral of jk_ff is
  signal q_int : std_logic := '0';
begin
  process (CLK, RST)
  begin
    if RST = '1' then
      q_int <= '0';
    elsif falling_edge(CLK) then
      if    J = '0' and K = '0' then q_int <= q_int;       -- mémorisation
      elsif J = '0' and K = '1' then q_int <= '0';         -- remise à 0
      elsif J = '1' and K = '0' then q_int <= '1';         -- mise à 1
      else                           q_int <= not q_int;   -- basculement
      end if;
    end if;
  end process;
  Q <= q_int;
end Behavioral;

library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

-- compteur modulo 8 asynchrone : J = K = 1, l'horloge de chaque étage est la sortie du précédent
entity count_8 is
  port (CLK, RST : in  std_logic;
        Q        : out std_logic_vector(2 downto 0));
end count_8;

architecture Structural of count_8 is
  signal q0, q1, q2 : std_logic;
begin
  FF0 : entity work.jk_ff port map (J => '1', K => '1', CLK => CLK, RST => RST, Q => q0);
  FF1 : entity work.jk_ff port map (J => '1', K => '1', CLK => q0,  RST => RST, Q => q1);
  FF2 : entity work.jk_ff port map (J => '1', K => '1', CLK => q1,  RST => RST, Q => q2);
  Q <= q2 & q1 & q0;
end Structural;
