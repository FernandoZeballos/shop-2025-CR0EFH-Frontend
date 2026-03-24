interface Props {
  title: string;
  subTitle?: string;
}

export const CustomJumbotron = ({ title, subTitle }: Props) => {
  const defaultSubTitle =
    "Encontrá todo lo que necesitás para tu hogar, siempre fresco y de la mejor calidad.";

  return (
    <section className="relative py-12 px-4 lg:px-8 bg-linear-to-br from-primary/5 via-primary/10 to-transparent overflow-hidden border-b border-primary/5">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]"></div>
      <div className="container relative mx-auto text-center z-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <h1 className="font-montserrat text-3xl lg:text-5xl font-bold tracking-tight mb-4 text-slate-800">
          {title}
        </h1>
        <p className="text-lg lg:text-xl text-slate-600 mb-2 max-w-2xl mx-auto">
          {subTitle || defaultSubTitle}
        </p>
      </div>
    </section>
  );
};
