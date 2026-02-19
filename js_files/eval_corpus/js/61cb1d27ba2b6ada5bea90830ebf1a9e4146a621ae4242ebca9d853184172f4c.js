
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3, a4) {

        function f5(a6) {

            const v9 = +610.6863605505821;

            -1000000000.0 % -1000000000.0;

            v9 % 1073741823;

        }

        new Worker(f5, { type: "function" });

    }

}

new C1();

new C1();

new C1();