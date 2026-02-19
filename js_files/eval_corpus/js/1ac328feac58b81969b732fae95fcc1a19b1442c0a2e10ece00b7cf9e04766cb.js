
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = {};

t0.f = 10;

function f2() {

    function f3() {

    }

    new Worker(f3, { type: "function" });

}

f2();

f2();