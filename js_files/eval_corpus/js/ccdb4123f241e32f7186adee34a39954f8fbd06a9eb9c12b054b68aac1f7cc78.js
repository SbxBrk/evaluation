
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v5 = new WeakMap();

    class C6 {

        constructor(a8, a9) {

            v5.set(this);

            gc("async");

        }

    }

    new C6();

    new C6();

    return C6;

}

const v19 = new Worker(f0, { type: "function" });

v19.getMessage(f0);