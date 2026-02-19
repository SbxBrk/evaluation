
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2) {

        function f3(a4, a5) {

            return a4;

        }

        new Worker(f3, { type: "function" });

    }

}

new C0(C0);

new C0();

new C0();