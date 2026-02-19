
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    constructor(a4, a5, a6, a7) {

        function f8() {

        }

        new Worker(f8, { type: "function" });

    }

}

new C2();

new C2();

new C2();

gc({});