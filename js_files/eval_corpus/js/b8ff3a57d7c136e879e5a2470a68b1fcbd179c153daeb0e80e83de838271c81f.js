
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    /(?<a>(?<b>(?<c>(?<d>.).).).)/udg.test();

    return a2;

}

function f5(a6, a7, a8) {

    function f9(a10, a11, a12) {

        return a12(f5, a12);

    }

    f9(f9, f9, f0);

    return a8;

}

f5(f0, f0, f5);

f5();

%OptimizeFunctionOnNextCall(f5);

f5();