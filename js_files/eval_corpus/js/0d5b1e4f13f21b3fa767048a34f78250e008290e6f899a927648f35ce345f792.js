
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let v4 = 0; v4 < 5; v4++) {

        const v5 = /Aa|bc/mdi;

        function f6(a7, a8) {

            return a8;

        }

        v5.constructor = f6;

        v5.test();

    }

    return a3;

}

const v13 = new Worker(f0, { type: "function" });

v13.getMessage(Worker);