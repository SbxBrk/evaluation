
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint16Array(Uint16Array);
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return Uint16Array;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f3(a4, a5) {
FuzzerInjectionPoint(6);
    const v10 = new SharedArrayBuffer(2018, { maxByteLength: 2018 });
FuzzerInjectionPoint(7);
    const v11 = new Uint16Array(v10);
FuzzerInjectionPoint(8);
    return v11;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Object.defineProperty(f2, Symbol.species, { configurable: true, value: f3 });
FuzzerInjectionPoint(11);
v1.constructor = f2;
FuzzerInjectionPoint(12);
v1.slice();
FuzzerInjectionPoint(13);