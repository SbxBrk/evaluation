
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Array {

    constructor(a3, a4) {

        super();

        function f5(a6) {

            function f7(a8) {

                !a8;

                f5.sinh();

                return Array;

            }

            eval(a3);

            return f7;

        }

        new Worker(f5, { type: "function" });

    }

}

new C1();