library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

-- détecteur de la séquence 101 : machine de Moore (4 états)
entity det_moore is
  port (CLK, RESET, din : in  std_logic;
        dout            : out std_logic);
end det_moore;

architecture Behavioral of det_moore is
  type etat is (A, B, C, D);            -- D : séquence 101 détectée
  signal e : etat := A;
begin
  process (CLK)
  begin
    if rising_edge(CLK) then
      if RESET = '1' then
        e <= A;
      else
        case e is
          when A => if din = '1' then e <= B; else e <= A; end if;
          when B => if din = '1' then e <= B; else e <= C; end if;
          when C => if din = '1' then e <= D; else e <= A; end if;
          when D => if din = '1' then e <= B; else e <= C; end if;
        end case;
      end if;
    end if;
  end process;
  -- Moore : la sortie ne dépend que de l'état
  dout <= '1' when e = D else '0';
end Behavioral;
