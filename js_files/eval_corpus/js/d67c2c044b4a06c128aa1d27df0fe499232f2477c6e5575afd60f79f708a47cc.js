
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    ([9.235680848413664e+307,-1.2255180043083608e+308,-2.2250738585072014e-308]).toLocaleString();

    return a2;

}

const v9 = new Worker(f0, { type: "function" });

v9.getMessage();