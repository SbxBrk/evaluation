
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    return f0;

}

new Worker(f0, { type: "function" });

function f7(a8, a9) {

    const v11 = constructor();

    function F12(a14, a15, a16) {

        if (!new.target) { throw 'must be called with new'; }

        eval(v11[1]);

    }

    return constructor;

}

new Worker(f7, { type: "function" });