
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Array {

    constructor(a3, a4) {

        super();

        function f5(a6) {

            function f7(a8) {

                !a8;

                return Math.sinh();

            }

            function f12(a13, a14, a15) {

                return a13;

            }

            eval(f12.toString(f12, a6, Array, Array));

            return a4;

        }

        new Worker(f5, { type: "function" });

    }

}

new C1();

new C1();