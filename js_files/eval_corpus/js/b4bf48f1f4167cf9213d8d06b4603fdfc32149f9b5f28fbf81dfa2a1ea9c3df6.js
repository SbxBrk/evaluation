
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4(a5, a6, a7) {

        const v10 = !(!{});

        v10 && v10;

    }

    f4();

    f4();

    %OptimizeMaglevOnNextCall(f4);

    f4();

}

new Worker(f0, { type: "function" });