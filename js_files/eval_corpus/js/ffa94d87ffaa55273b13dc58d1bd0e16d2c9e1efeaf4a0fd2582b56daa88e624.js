
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = %WasmStruct();

const v1 = /1B[\cZ]?/dvgiy;

v1.toJSON = v0;

const v2 = [v1];

function f3(a4, a5) {

    return a5;

}

const v8 = { type: "function" };

v8.arguments = v2;

new Worker(f3, v8);