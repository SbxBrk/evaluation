
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4(a5, a6, a7) {

        const v8 = /(\2)(\1)/mdvsg;

        function f9(a10) {

            v8.test(a10);

            return v8;

        }

        f9(f0);

        f9(f4);

        %OptimizeFunctionOnNextCall(f9);

        f9();

        return f0;

    }

    f4();

    return f0;

}

const v19 = new Worker(f0, { type: "function" });

v19.getMessage();