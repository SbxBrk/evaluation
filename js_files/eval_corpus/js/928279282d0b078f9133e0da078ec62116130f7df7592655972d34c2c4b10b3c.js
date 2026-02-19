
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    class C5 extends Map {

        constructor(a7) {

            super();

            Int16Array(this);

        }

    }

}

const v13 = new Worker(f0, { type: "function" });

v13.postMessage(5);