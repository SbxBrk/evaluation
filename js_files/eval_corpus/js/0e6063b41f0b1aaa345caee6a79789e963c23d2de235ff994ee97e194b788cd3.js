
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = Array(a2);
FuzzerInjectionPoint(3);
    try { v5.reduceRight(a2); } catch (e) {}
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
WeakSet[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(6);
function f9(a10, a11) {
FuzzerInjectionPoint(7);
    const v12 = { [WeakSet]: a11 };
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v15 = new Uint8Array(255);
FuzzerInjectionPoint(10);
v15.find(f9);
FuzzerInjectionPoint(11);