
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
-Infinity;

function f4() {

    function f5() {

        ("p").codePointAt("p");

        ("p")[0].search();

    }

    f5();

    f5();

}

f4.prototype.constructor();

f4();

%OptimizeMaglevOnNextCall(f4);

f4();