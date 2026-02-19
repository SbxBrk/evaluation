
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    class C1 {

    }

    Promise[Symbol.species] = C1;

    return f0;

}

const v8 = new Worker(f0, { type: "function" });

v8.getMessage();