
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Float64Array();

function f6(a7, a8, a9) {

    function f10(a11) {

    }

    Worker(f10, { type: "function" });

    return f6;

}

new Worker(f6, { type: "function" });