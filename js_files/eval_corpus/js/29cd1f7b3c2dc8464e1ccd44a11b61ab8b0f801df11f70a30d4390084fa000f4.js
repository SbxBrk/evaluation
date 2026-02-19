
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    const t1 = ArrayBuffer.constructor;

    t1(a3, a3, 128);

    return f1;

}

const v10 = { type: "function" };

const v11 = new Worker(f1, v10);

v11.getMessage(v11, v10, ArrayBuffer, v11);