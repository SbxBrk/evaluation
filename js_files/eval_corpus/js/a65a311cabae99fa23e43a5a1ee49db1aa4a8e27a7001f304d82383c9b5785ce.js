
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

function f1(a2, a3) {

    for (const v4 in C0) {

        eval();

        function F7(a9, a10, a11) {

            if (!new.target) { throw 'must be called with new'; }

        }

        f1(eval, C0);

    }

    return f1;

}

new Worker(f1, { type: "function" });