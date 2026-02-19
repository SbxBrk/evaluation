
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    function f5() {

        return f1;

    }

    -3.9149006996808394e+307 && f1;

    +f1;

    return a3;

}

new Worker(f1, { type: "function" });