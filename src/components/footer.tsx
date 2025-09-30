const Footer = () => {
  return (
    <footer className="hidden sm:block text-center text-sm text-gray-900 py-4 bg-transparent mt-4">
      <div className="flex flex-col sm:flex-row justify-center items-center space-y-2 sm:space-y-0 sm:space-x-8">
        <a href="#" className="hover:underline">About</a>
        <a href="#" className="hover:underline">Privacy</a>
        <a href="#" className="hover:underline">Terms of use</a>
        <a href="#" className="hover:underline">FAQ</a>
      </div>
    </footer>
  );
};

export default Footer;
