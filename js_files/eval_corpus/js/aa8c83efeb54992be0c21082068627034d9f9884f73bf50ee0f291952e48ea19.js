
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    function f1() {

        return ("p")[0].search();

    }

    f1();

    f1();

}

f0.prototype.constructor();

f0();

%OptimizeMaglevOnNextCall(f0);

f0();