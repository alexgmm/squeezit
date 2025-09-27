
const ShortenerForm = () => {
  return (
    <form className="flex flex-col sm:flex-row gap-3">
      <input
        type="url"
        placeholder="Paste your long URL here..."
        className="flex-grow p-4 border border-gray-300 rounded-lg text-lg shadow-sm transition duration-150 ease-in-out"
        required
      />
      <button
        type="submit"
        className="px-8 py-4 bg-[var(--azure)] text-white font-semibold rounded-lg shadow-xl hover:bg-[var(--azure-darker)] transition duration-200 ease-in-out text-lg w-full sm:w-auto transform active:scale-95"
      >
        squeeze it!
      </button>
    </form>
  );
};

export default ShortenerForm;