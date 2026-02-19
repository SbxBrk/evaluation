
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    try {

        f0();

    } catch(e2) {

        function f3(a4, a5) {

            return a5;

        }

        new Worker(f3, { type: "function" });

    }

    return f0;

}

f0();