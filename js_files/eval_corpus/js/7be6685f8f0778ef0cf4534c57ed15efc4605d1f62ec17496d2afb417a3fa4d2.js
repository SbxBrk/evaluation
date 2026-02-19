
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = /(?:a{5,1000000}){3,1000000}/mdvg;

    try {

        f0(v4, a3, a1);

    } catch(e6) {

    }

    ("58543").split(v4);

    return a1;

}

const v12 = new Worker(f0, { type: "function" });

v12.getMessage();