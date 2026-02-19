
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = /[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf]/mugi;

    v4.exec(a2);

    return v4;

}

const v9 = new Worker(f0, { type: "function" });

v9.getMessage();