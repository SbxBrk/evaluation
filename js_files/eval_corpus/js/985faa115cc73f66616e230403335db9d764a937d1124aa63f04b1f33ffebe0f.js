
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    class C2 {

    }

    BigUint64Array[Symbol.species] = C2;

    return C2;

}

const v8 = new Worker(f1, { type: "function" });

v8.getMessage(v8, v8, "function", v8);