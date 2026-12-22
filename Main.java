import java.io.*;

public class Main{
    static public void main(String gp[])throws Exception{

        File f=new File("Main.java");
        PrintStream ps=new PrintStream(f);

        for(int i=0;i<5;i++){
            ps.print(" 🍏 ");
        }



    }
}