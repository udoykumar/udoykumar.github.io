const Education = () => {
  return (
    <section className="py-16 ">
      <div className="max-w-5xl mx-auto px-4">
        {/* Section Title */}
        <h2 className="text-3xl font-bold text-center mb-10">
          Educational Qualification
        </h2>

        {/* Education Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* HSC */}
          <div className="card border border-slate-700 hover:border-cyan-500/50 transition-all shadow-md">
            <div className="card-body ">
              <h3 className="card-title">Higher Secondary Certificate (HSC)</h3>
              <p>
                <span className="font-semibold">Group:</span> Science
              </p>
              <p>
                <span className="font-semibold">Board:</span> Rajshahi
              </p>
              <p>
                <span className="font-semibold">Institution:</span> Pongu Shishu
                Niketon Somonnito Oboitonik Madhyamik Biddaloy
              </p>
              <p>
                <span className="font-semibold">Passing Year:</span> 2018
              </p>
              <p>
                <span className="font-semibold">Result:</span> GPA 4.00
              </p>
            </div>
          </div>

          {/* SSC */}
          <div className="card border border-slate-700 hover:border-cyan-500/50 transition-all shadow-md">
            <div className="card-body">
              <h3 className="card-title">Secondary School Certificate (SSC)</h3>
              <p>
                <span className="font-semibold">Group:</span> Science
              </p>
              <p>
                <span className="font-semibold">Board:</span> Rajshahi
              </p>
              <p>
                <span className="font-semibold">Institution:</span> Pongu Shishu
                Niketon Degree College
              </p>
              <p>
                <span className="font-semibold">Passing Year:</span> 2021
              </p>
              <p>
                <span className="font-semibold">Result:</span> GPA 3.89
              </p>
            </div>
          </div>
        </div>
        <div className="border border-slate-700 hover:border-cyan-500/50 transition-all shadow-md h-20 text-center p-4">
          <p className="text-4xl">Honours 3rd Year Ongoing</p>
        </div>
      </div>
    </section>
  );
};

export default Education;
