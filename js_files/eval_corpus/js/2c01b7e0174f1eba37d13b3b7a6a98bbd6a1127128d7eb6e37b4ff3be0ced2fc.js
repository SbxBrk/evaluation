
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        function f5(a6, a7, a8) {

            with (11) {

                function f10(a11, a12) {

                    Math.min();

                    return a12;

                }

                f10(f10, f5);

                class C16 {

                    constructor(a18, a19) {

                        %OptimizeFunctionOnNextCall(f10);

                    }

                }

            }

            return a2;

        }

        f5();

        return f5(f5(a2, a1, a1), f4, f5);

    }

    f4();

    f4();

    f4();

    return f0;

}

const v29 = new Worker(f0, { type: "function" });

v29.getMessage(Worker);