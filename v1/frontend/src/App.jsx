import { useState } from "react";
import "./App.css";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Snackbar from "@mui/material/Snackbar";

import SendIcon from "@mui/icons-material/Send";
import ThumbUp from "@mui/icons-material/ThumbUp";
import Download from "@mui/icons-material/Download";
import List from "@mui/material/List";

import IanImg from "./assets/ian.jpg";


function App() {
  const [open, setOpen] = useState(false);

  const handleLikeClick = () => {
    setOpen(true);
  };
  const handleClose = (event, reason) => {
    if (reason === "clickaway") return; // evita fechar se clicar fora
    setOpen(false);
  };

  return (
    <>
      <h1>Aqui eu listo todos os motivos pelo qual Ian é prosty</h1>
      <ul>
        <li>O cara já foi flagrado inúmeras vezes em Tião</li>
        <li>Existem diversas menções que esse homem faz horrores em troca de uma buchada</li>
        <li>Toda vez que ele vai no dentista (peu), dá pra ver os machucados no ceu da boca dele (é gosmento e escuro)</li>
        <li>tem cu acinzentado</li>
        <li>É mais rodado que caminhão velho e kaline</li>
        <li>horny ASF 🥵🥵😈😈</li>
        <li>todos os professores da COOPEC estão cientes que ian e neto sempre saem da sala ao mesmo tempo</li>
      </ul>

      <img src={IanImg} alt="Ian" width={400} style={{margin:30}} />

      <Stack direction={"row"} spacing={5} sx={{ justifyContent: "center" }}>
        <Button
          className="dumbButtons"
          variant="contained"
          endIcon={<SendIcon />}
          onClick={() => {
            window.open(
              "https://www.youtube.com/watch?v=xvFZjo5PgG0",
              "_blank"
            );
          }}
        >
          Compartilhar
        </Button>

        <Button
          variant="contained"
          endIcon={<ThumbUp />}
          onClick={handleLikeClick}
        >
          Curtir
        </Button>

        <Button
          variant="contained"
          endIcon={<Download />}
          href="/Área de Trabalho.png"
          download
        >
          Baixar
        </Button>
      </Stack>

      <Snackbar
        open={open}
        autoHideDuration={400}
        onClose={handleClose}
        message="Seu idiota de bosta. Por que eu teria conectado essa porra de site em algum servidor hein? Não tem motivo nenhum pra eu contabilizar os likes desse site horroroso lixoso"
      />
    </>
  );
}

export default App;
