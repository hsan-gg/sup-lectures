library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

-- décodeur 2 vers 4 ; G = 1 : toutes les sorties à 0 (validation active à l'état bas)
entity dec_2x4 is
  port (G     : in  std_logic;
        e_in  : in  std_logic_vector(1 downto 0);
        s_out : out std_logic_vector(3 downto 0));
end dec_2x4;

architecture Behavioral of dec_2x4 is
begin
  process (G, e_in)
  begin
    if G = '1' then
      s_out <= "0000";
    else
      case e_in is
        when "00"   => s_out <= "0001";
        when "01"   => s_out <= "0010";
        when "10"   => s_out <= "0100";
        when others => s_out <= "1000";
      end case;
    end if;
  end process;
end Behavioral;
