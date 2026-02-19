
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    const v5 = %WasmStruct();

}

const v9 = new Worker(f1, { type: "function" });

v9.getMessage();