
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 9007199254740990;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v6 = new SharedArrayBuffer(257, { maxByteLength: 65536 });
FuzzerInjectionPoint(5);
const v8 = new Float64Array(v6);
FuzzerInjectionPoint(6);
v8.valueOf = f1;
FuzzerInjectionPoint(7);
v8[8] = v8;
FuzzerInjectionPoint(8);
const v10 = new Uint16Array(v6);
FuzzerInjectionPoint(9);
v10.set(v8);
FuzzerInjectionPoint(10);