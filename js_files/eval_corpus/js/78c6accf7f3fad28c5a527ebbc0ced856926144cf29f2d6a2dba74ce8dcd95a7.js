
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f10(a11, a12) {

    function F13(a15, a16, a17) {

        if (!new.target) { throw 'must be called with new'; }

        eval();

    }

    return a11;

}

const v23 = new Worker(f10, { type: "function" });

try { v23.postMessage(); } catch (e) {}