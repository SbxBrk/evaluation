
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

function f1(a2, a3, a4) {

    function f5(a6) {

        for (let i9 = 0, i10 = 10;

            (() => {

                try {

                } catch(e11) {

                }

                return C0;

            })();

            ) {

        }

        return eval();

    }

    eval();

    return C0;

}

new Worker(f1, { type: "function" });