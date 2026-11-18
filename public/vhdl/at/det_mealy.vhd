library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

-- détecteur de la séquence 101 : machine de Mealy (3 états)
entity det_mealy is
  port (CLK, RESET, din : in  std_logic;
        dout            : out std_logic);
end det_mealy;

architecture Behavioral of det_mealy is
  type etat is (A, B, C);               -- A : rien, B : « 1 », C : « 10 »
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
          when C => if din = '1' then e <= B; else e <= A; end if;
        end case;
      end if;
    end if;
  end process;
  -- Mealy : la sortie dépend de l'état ET de l'entrée
  dout <= '1' when (e = C and din = '1') else '0';
end Behavioral;
