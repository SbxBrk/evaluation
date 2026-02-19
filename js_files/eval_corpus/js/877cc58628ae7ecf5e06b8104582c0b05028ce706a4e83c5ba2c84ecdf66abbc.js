
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(2018, { maxByteLength: 2018 });
FuzzerInjectionPoint(2);
const v6 = new Uint16Array(v4);
FuzzerInjectionPoint(3);
function f7(a8) {
FuzzerInjectionPoint(4);
    return v4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f9() {
FuzzerInjectionPoint(7);
    function f10() {
FuzzerInjectionPoint(8);
        return v6;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f10;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
function f11(a12) {
FuzzerInjectionPoint(13);
    return f11;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
Object.defineProperty(f7, Symbol.species, { get: f9, set: f11 });
FuzzerInjectionPoint(16);
v6.constructor = f7;
FuzzerInjectionPoint(17);
v6.slice();
FuzzerInjectionPoint(18);