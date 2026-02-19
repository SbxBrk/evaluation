
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(237, { maxByteLength: 1247228538 });
FuzzerInjectionPoint(2);
const v6 = new Uint32Array(v4);
FuzzerInjectionPoint(3);
function f7(a8) {
FuzzerInjectionPoint(4);
    return v4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f9() {
FuzzerInjectionPoint(7);
    function f10(a11, a12) {
FuzzerInjectionPoint(8);
        const v14 = new Int8Array(v4);
FuzzerInjectionPoint(9);
        return v14;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return f10;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
function f15(a16) {
FuzzerInjectionPoint(14);
    return 237;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
Object.defineProperty(f7, Symbol.species, { configurable: true, enumerable: true, get: f9, set: f15 });
FuzzerInjectionPoint(17);
v6.constructor = f7;
FuzzerInjectionPoint(18);
v6.slice();
FuzzerInjectionPoint(19);