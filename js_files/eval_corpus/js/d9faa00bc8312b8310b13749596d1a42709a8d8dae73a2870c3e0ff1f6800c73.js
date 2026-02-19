
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    function F3(a5, a6, a7) {

        if (!new.target) { throw 'must be called with new'; }

        eval(a2);

    }

    eval(a2);

    return F3;

}

new Worker(f0, { type: "function" });