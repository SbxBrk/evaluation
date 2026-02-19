
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    /\p{Changes_When_NFKC_Casefolded}/mdvsg.test(f0);

    return a2;

}

const v8 = { type: "function" };

const v9 = new Worker(f0, v8);

v9.getMessage(v8, f0);