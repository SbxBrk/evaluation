
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint16Array();

function f5(a6, a7, a8) {

    function f9() {

        for (let v10 = 0; v10 < 5; v10++) {

            function f12(a13, a14, a15) {

                Math.cosh();

                return f12;

            }

            f12(512);

            %OptimizeFunctionOnNextCall(f12);

            !v10;

        }

    }

    f9();

    return f9;

}

new Worker(f5, { type: "function" });