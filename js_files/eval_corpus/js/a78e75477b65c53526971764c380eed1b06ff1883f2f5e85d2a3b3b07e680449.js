
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5, a6) {

    const v7 = %WasmStruct();

    let v8 = 64;

    v8 &= 118;

}

const v12 = new Worker(f3, { type: "function" });

v12.getMessage();