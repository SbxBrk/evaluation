
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [4294967295,4294967295];

function f8(a9, a10) {

    function F13(a15, a16, a17) {

        if (!new.target) { throw 'must be called with new'; }

        try {

            Object.defineProperty(v3, a17, { enumerable: true, set: f8 });

        } finally {

        }

        eval(Date.setSeconds());

    }

    return -1869397546;

}

new Worker(f8, { type: "function" });