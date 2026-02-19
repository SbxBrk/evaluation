
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    (-2.2250738585072014e-308).toString(2.814193789850467);

    return 2.814193789850467;

}

const v10 = { type: "function" };

Object.defineProperty(v10, "flushDenormals", { writable: true, enumerable: true, value: WeakMap });

const v11 = new Worker(f1, v10);

v11.getMessage();