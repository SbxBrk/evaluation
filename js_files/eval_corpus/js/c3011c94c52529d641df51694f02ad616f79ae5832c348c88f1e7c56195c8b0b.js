
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = { maxByteLength: 1247228538 };
FuzzerInjectionPoint(2);
const v4 = new ArrayBuffer(237, v2);
FuzzerInjectionPoint(3);
const v6 = new Uint32Array(Uint32Array);
FuzzerInjectionPoint(4);
function f7(a8) {
FuzzerInjectionPoint(5);
    return a8;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f9() {
FuzzerInjectionPoint(8);
    function f10(a11, a12) {
FuzzerInjectionPoint(9);
        const v14 = new Int8Array(v4);
FuzzerInjectionPoint(10);
        return v14;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return f10;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
function f15(a16) {
FuzzerInjectionPoint(15);
    return v2;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
Object.defineProperty(f7, Symbol.species, { configurable: true, enumerable: true, get: f9, set: f15 });
FuzzerInjectionPoint(18);
v6.constructor = f7;
FuzzerInjectionPoint(19);
v6.slice();
FuzzerInjectionPoint(20);