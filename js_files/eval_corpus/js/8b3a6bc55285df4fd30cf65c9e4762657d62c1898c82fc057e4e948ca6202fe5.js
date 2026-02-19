
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v5 = new BigUint64Array(459);
FuzzerInjectionPoint(3);
    const t2 = Array.from(v5);
FuzzerInjectionPoint(4);
    delete t2[9];
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function F10() {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F10();
FuzzerInjectionPoint(10);
const v14 = new Uint8Array(255);
FuzzerInjectionPoint(11);
v14.find(f0);
FuzzerInjectionPoint(12);