
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 1000000000.0 << 1000000000.0;

function f2(a3, a4, a5) {

    Symbol[3866] &= typeof v1;

    class C8 {

        [C8];

    }

    return f2;

}

new Worker(f2, { type: "function" });