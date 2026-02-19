
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(2018, { maxByteLength: 2018 });
FuzzerInjectionPoint(2);
const v7 = new Uint16Array(v5);
FuzzerInjectionPoint(3);
function f8(a9, a10) {
FuzzerInjectionPoint(4);
    return 7.80450495336768;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v7[Symbol.toPrimitive] = f8;
FuzzerInjectionPoint(7);
v7[984] = v7;
FuzzerInjectionPoint(8);