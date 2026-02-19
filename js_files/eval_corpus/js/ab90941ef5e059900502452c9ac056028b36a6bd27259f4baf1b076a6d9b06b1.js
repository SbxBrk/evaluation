
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f9(a10) {
FuzzerInjectionPoint(2);
    const v11 = {};
FuzzerInjectionPoint(3);
    const t2 = v11.toString();
FuzzerInjectionPoint(4);
    t2[[4294967297,-15,39470]] >>>= 255;
FuzzerInjectionPoint(5);
    return v11;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f9();
FuzzerInjectionPoint(8);
f9(16);
FuzzerInjectionPoint(9);
const v16 = %WasmStruct();
FuzzerInjectionPoint(10);