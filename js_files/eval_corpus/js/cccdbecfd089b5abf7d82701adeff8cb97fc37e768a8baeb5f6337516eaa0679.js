
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {

    const v4 = constructor().Intl;

    const v5 = v4.Segmenter;

    const v6 = new v5(f0, f0, v5);

    const v7 = v6.constructor;

    const v8 = new v7(v7, v4, f0, f0, constructor);

    new Uint16Array(v8.segment(v5, v8));

    return v6;

}

const v14 = { type: "function" };

const v15 = new Worker(f0, v14);

v15.getMessage(f0, "function", "function", v15, v14);