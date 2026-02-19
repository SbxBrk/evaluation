
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = Array(a2);
FuzzerInjectionPoint(3);
    ({ __proto__: v5 }).keys();
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
WeakSet[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(6);
function f10(a11, a12) {
FuzzerInjectionPoint(7);
    const v13 = { [WeakSet]: a12 };
FuzzerInjectionPoint(8);
    return a11;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v16 = new Uint8Array(255);
FuzzerInjectionPoint(11);
v16.find(f10);
FuzzerInjectionPoint(12);