
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Uint8ClampedArray {

    constructor(a3, a4) {
FuzzerInjectionPoint(3);
    }

}
FuzzerInjectionPoint(5);
function F5(a7) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f8() {
FuzzerInjectionPoint(9);
    return f8;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
try {
FuzzerInjectionPoint(12);
    new SharedArrayBuffer(-2);
FuzzerInjectionPoint(13);
} catch(e12) {
FuzzerInjectionPoint(14);
    e12.stack;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v16 = new BigInt64Array(10);
FuzzerInjectionPoint(17);
v16.includes(SharedArrayBuffer);