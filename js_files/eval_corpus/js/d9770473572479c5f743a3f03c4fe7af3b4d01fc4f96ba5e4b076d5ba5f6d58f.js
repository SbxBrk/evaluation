
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(4008);
FuzzerInjectionPoint(2);
const v5 = new Uint8Array(v4);
FuzzerInjectionPoint(3);
function f6() {
FuzzerInjectionPoint(4);
    return Uint16Array;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f7(a8) {
FuzzerInjectionPoint(7);
    return f7;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(v5, "constructor", { enumerable: true, get: f6, set: f7 });
FuzzerInjectionPoint(10);
v5.slice();
FuzzerInjectionPoint(11);