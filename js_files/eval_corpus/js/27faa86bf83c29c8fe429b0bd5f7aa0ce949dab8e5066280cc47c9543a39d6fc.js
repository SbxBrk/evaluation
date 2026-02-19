
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(ArrayBuffer);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    return f3;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f4(a5, a6) {
FuzzerInjectionPoint(6);
    const v11 = new SharedArrayBuffer(2018, { maxByteLength: 2018 });
FuzzerInjectionPoint(7);
    const v12 = new Uint16Array(v11);
FuzzerInjectionPoint(8);
    return v12;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Object.defineProperty(f3, Symbol.species, { configurable: true, value: f4 });
FuzzerInjectionPoint(11);
v2.constructor = f3;
FuzzerInjectionPoint(12);
v2.slice();
FuzzerInjectionPoint(13);