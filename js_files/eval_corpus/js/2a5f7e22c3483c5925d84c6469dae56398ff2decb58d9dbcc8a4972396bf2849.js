
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    BigInt["asIntN"](16, -256n >> -256n);

    return a3;

}

const v13 = new Worker(f0, { type: "function" });

v13.getMessage();