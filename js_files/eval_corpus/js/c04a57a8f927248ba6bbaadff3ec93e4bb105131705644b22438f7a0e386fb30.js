
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    let v3;
FuzzerInjectionPoint(3);
    try { v3 = a2.constructor(BigUint64Array); } catch (e) {}
FuzzerInjectionPoint(4);
    arguments.constructor.isFrozen(v3);
FuzzerInjectionPoint(5);
    arguments[0] = arguments;
FuzzerInjectionPoint(6);
    return a2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v7 = f1.prototype;
FuzzerInjectionPoint(9);
v7.constructor(v7);
FuzzerInjectionPoint(10);
for (let i11 = 0, i12 = 10; i12; i12--) {
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);