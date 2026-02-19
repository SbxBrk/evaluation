
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    return f0;

}

const v7 = new Worker(f0, { type: "function" });

v7.postMessage(5);

function f10(a11, a12) {

    function F13(a15, a16, a17) {

        if (!new.target) { throw 'must be called with new'; }

        for (; 10;) {

        }

    }

    F13(a12, F13, f10);

    return a11;

}

new Worker(f10, { type: "function" });