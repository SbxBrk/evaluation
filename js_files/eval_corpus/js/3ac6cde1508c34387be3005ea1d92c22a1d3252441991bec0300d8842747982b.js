
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

}

function f2(a3, a4) {

    function f5(a6) {

        F0["valueOf"]();

        return f2;

    }

    gc = F0;

    eval();

    return f5;

}

new Worker(f2, { type: "function" });