
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    return a3;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4(a5, a6) {
FuzzerInjectionPoint(5);
    a5.includes(f1);
FuzzerInjectionPoint(6);
    const v9 = Array.find;
FuzzerInjectionPoint(7);
    try { v9(); } catch (e) {}
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
WeakSet[Symbol.toPrimitive] = f4;
FuzzerInjectionPoint(10);
function f13(a14, a15) {
FuzzerInjectionPoint(11);
    const v16 = { [WeakSet]: a15 };
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v19 = new Uint8Array(255);
FuzzerInjectionPoint(14);
v19.find(f13);
FuzzerInjectionPoint(15);