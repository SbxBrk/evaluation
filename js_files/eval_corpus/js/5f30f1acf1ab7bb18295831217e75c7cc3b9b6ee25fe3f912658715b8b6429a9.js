
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new SharedArrayBuffer(4008);
FuzzerInjectionPoint(2);
const v4 = new BigUint64Array(v3);
FuzzerInjectionPoint(3);
function f5() {
FuzzerInjectionPoint(4);
    function f6(a7) {
FuzzerInjectionPoint(5);
        return v4;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f6[Symbol.species] = f6;
FuzzerInjectionPoint(8);
    return f6;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f10(a11) {
FuzzerInjectionPoint(11);
    return BigUint64Array;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
Object.defineProperty(v4, "constructor", { enumerable: true, get: f5, set: f10 });
FuzzerInjectionPoint(14);
v4.slice();
FuzzerInjectionPoint(15);