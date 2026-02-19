
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    return -4294967295;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v7 = new ArrayBuffer(129, { maxByteLength: 256 });
FuzzerInjectionPoint(5);
const v9 = new Uint16Array(v7);
FuzzerInjectionPoint(6);
v9.valueOf = f1;
FuzzerInjectionPoint(7);
v9[23] = v9;
FuzzerInjectionPoint(8);