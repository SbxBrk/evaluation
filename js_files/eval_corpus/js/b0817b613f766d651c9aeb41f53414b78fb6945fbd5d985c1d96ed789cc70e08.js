
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(257, { maxByteLength: 65537 });
FuzzerInjectionPoint(2);
const v6 = new Float64Array(v4);
FuzzerInjectionPoint(3);
function f7(a8) {
FuzzerInjectionPoint(4);
    v4.resize(65537);
FuzzerInjectionPoint(5);
    return 65537;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(v6, "valueOf", { value: f7 });
FuzzerInjectionPoint(8);
v6[235] = v6;
FuzzerInjectionPoint(9);