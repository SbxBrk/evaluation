
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {

    function f6(a7, a8) {

        const v10 = typeof f2;

        eval(v10, v10, ...4085, ..."type");

        return eval;

    }

    return 4085;

}

new Worker(f2, { type: "function" });