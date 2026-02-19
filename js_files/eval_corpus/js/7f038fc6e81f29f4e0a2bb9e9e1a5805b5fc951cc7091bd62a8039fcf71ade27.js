
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {

    if (!new.target) { throw 'must be called with new'; }

    function f5(a6, a7, a8) {

        function f9(a10, a11, a12) {

            const v13 = [-Infinity,-107.39089435523158,-3.0];

            function F14(a16, a17) {

                if (!new.target) { throw 'must be called with new'; }

                a17.arguments;

            }

            new F14(v13, F14);

            return a8;

        }

        const v20 = f9();

        f9();

        %OptimizeFunctionOnNextCall(f9);

        f9(a7, a8, v20);

        return F0;

    }

    const v26 = new Worker(f5, { type: "function" });

    v26.getMessage(F0, F0, F0);

}

new F0();