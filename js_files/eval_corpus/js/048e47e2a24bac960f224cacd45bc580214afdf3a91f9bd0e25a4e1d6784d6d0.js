
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v8 = new ArrayBuffer(1994, { maxByteLength: 1994 });

    v8.resize();

    return f0;

}

const v12 = { type: "function" };

const v13 = new Worker(f0, v12);

v13.getMessage(Worker, v13, v13, v13, v12);