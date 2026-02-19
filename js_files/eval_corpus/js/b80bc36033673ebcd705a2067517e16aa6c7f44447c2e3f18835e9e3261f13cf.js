
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(2018, { maxByteLength: 2018 });
FuzzerInjectionPoint(2);
const v6 = new Uint16Array(v4);
FuzzerInjectionPoint(3);
function f7(a8) {
FuzzerInjectionPoint(4);
    return f7;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f9() {
FuzzerInjectionPoint(7);
    function f10() {
FuzzerInjectionPoint(8);
        const v13 = new Uint32Array(3127);
FuzzerInjectionPoint(9);
        return v13;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return f10;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
function f14(a15) {
FuzzerInjectionPoint(14);
    return v4;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
Object.defineProperty(f7, Symbol.species, { get: f9, set: f14 });
FuzzerInjectionPoint(17);
v6.constructor = f7;
FuzzerInjectionPoint(18);
v6.slice();
FuzzerInjectionPoint(19);