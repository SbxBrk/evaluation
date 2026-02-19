
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    const v5 = %WasmStruct();

    const t2 = Array(65537);

    t2.length %= ("boolean").length;

    gc();

}

const v16 = new Worker(f1, { type: "function" });

v16.getMessage();