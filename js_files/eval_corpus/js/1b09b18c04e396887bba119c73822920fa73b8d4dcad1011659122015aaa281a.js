
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4(a5, a6, a7) {

        function f8(a9, a10, a11) {

            return a10;

        }

        %OptimizeFunctionOnNextCall(f8);

        f8(a5, f0, a5);

        return f0;

    }

    f4();

    f4();

    gc();

    return a2;

}

const v20 = new Worker(f0, { type: "function" });

v20.getMessage();