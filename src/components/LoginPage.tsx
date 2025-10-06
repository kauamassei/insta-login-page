import instaImage from "../assets/insta-img2.png";
import instaLogo from "../assets/insta-logo.png";
import appleLogo from "../assets/apple.png";
import googleLogo from "../assets/google.png";

const LoginPage = () => {
  return (
    <>
      <div className="h-screen w-screen grid grid-cols-1 md:grid-cols-2 grid-rows-6">
        <div className="row-span-5 md:flex justify-end hidden">
          <img className="w-max-96" src={instaImage} alt="Insta imagem" />
        </div>

        <div className="row-span-5 flex flex-col justify-center items-center grid-cols-1">
          <form className="w-80 flex flex-col justify-center items-center border rounded-sm px-10 py-4 gap-5">
            <img className="w-52" src={instaLogo} alt="Logo instagram" />

            <input
              className="bg-slate-50 h-9 w-full pl-3 border rounded-sm"
              type="text"
              placeholder="Insira seu nome, email ou telefone"
            />
            <input
              className="bg-slate-50 h-9 w-full pl-3 border rounded-sm"
              type="text"
              placeholder="Senha"
            />
            <button className="bg-blue-400 w-full rounded-md h-8 text-slate-50 hover:bg-blue-300">
              Entrar
            </button>

            <a className="text-blue-800 font-bold cursor-pointer">
              Logar com o Facebook
            </a>
            <a className="text-blue-800 text-sm cursor-pointer">
              Esqueci minha senha
            </a>
          </form>

          <div className="border w-80 my-4 text-center py-4">
            <p>
              Não tem conta?{" "}
              <a className="text-blue-400 font-bold cursor-pointer">
                Cadastrar-se
              </a>
            </p>
          </div>

          <p>Obtenha o aplicativo</p>
          <div className="flex gap-4 ">
            <a href="https://apps.apple.com/br/app/instagram/id389801252">
              {" "}
              <img className="h-10" src={appleLogo} alt="App store logo" />
            </a>
            <a href="https://play.google.com/store/apps/details?id=com.instagram.android&hl=pt_BR">
              {" "}
              <img className="h-10" src={googleLogo} alt="Google logo" />
            </a>
          </div>
        </div>

        <footer className="row-span-1 col-span-2">
          <ul className="flex flex-wrap gap-5 justify-center">
            <li className="text-slate-800 text-sm">Meta</li>
            <li className="text-slate-800 text-sm">About</li>
            <li className="text-slate-800 text-sm">Blog</li>
            <li className="text-slate-800 text-sm">Jobs</li>
            <li className="text-slate-800 text-sm">Help</li>
            <li className="text-slate-800 text-sm">API</li>
            <li className="text-slate-800 text-sm">Privacy</li>
            <li className="text-slate-800 text-sm">Terms</li>
            <li className="text-slate-800 text-sm">Locations</li>
            <li className="text-slate-800 text-sm">Instagram Lite</li>
            <li className="text-slate-800 text-sm">
              Contact uploading and non-users
            </li>
            <li className="text-slate-800 text-sm">Meta Verified</li>
          </ul>

          <ul className="flex flex-wrap gap-5 justify-center mt-6">
            <li className="text-slate-800">Português (Brasil)</li>
            <li className="text-slate-800">© 2025 Instagram from Meta</li>
          </ul>
        </footer>
      </div>
    </>
  );
};

export default LoginPage;
