
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(21, { maxByteLength: 21 });
FuzzerInjectionPoint(2);
const v7 = new Float32Array(v5);
FuzzerInjectionPoint(3);
function f8() {
FuzzerInjectionPoint(4);
    function f9() {
FuzzerInjectionPoint(5);
        return 9007199254740990;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return f9;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f10(a11) {
FuzzerInjectionPoint(10);
    return f10;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
Object.defineProperty(v7, Symbol.toPrimitive, { get: f8, set: f10 });
FuzzerInjectionPoint(13);
v7[2] = v7;
FuzzerInjectionPoint(14);
const v16 = new Int16Array(1022);
FuzzerInjectionPoint(15);
v16.set(v7);
FuzzerInjectionPoint(16);