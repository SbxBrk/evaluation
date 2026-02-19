
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = [2.2250738585072014e-308,NaN,1e-15,0.7821712064402617,-6.737587297378937e+307,1000000000000.0,-2.0];

    function f6(a7, a8, a9) {

        Symbol.for();

        Symbol.for(a9);

        Symbol.for(Symbol);

        Symbol.for(a7);

        return a3;

    }

    f6(f6, Date, v4);

    return a1;

}

const v19 = new Worker(f0, { type: "function" });

v19.getMessage();