
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {

    class C2 {

    }

    class C3 extends C2 {

        constructor(a5, a6, a7, a8) {

            super();

        }

    }

    return a1;

}

new Worker(f0, { type: "function" });