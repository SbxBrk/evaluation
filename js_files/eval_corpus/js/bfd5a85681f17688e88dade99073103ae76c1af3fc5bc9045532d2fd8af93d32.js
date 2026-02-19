
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int16Array();
FuzzerInjectionPoint(2);
const v7 = new SharedArrayBuffer(10);
FuzzerInjectionPoint(3);
const v8 = new Uint16Array(v7);
FuzzerInjectionPoint(4);
function f9() {
FuzzerInjectionPoint(5);
    return Float64Array;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f10(a11) {
FuzzerInjectionPoint(8);
    return 10;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Object.defineProperty(v8, "constructor", { enumerable: true, get: f9, set: f10 });
FuzzerInjectionPoint(11);
v8.slice();
FuzzerInjectionPoint(12);