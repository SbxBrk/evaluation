
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = Array(a4);
FuzzerInjectionPoint(3);
    ({ __proto__: v5 }).push();
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
WeakSet[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(6);
function f10(a11, a12) {
FuzzerInjectionPoint(7);
    const v13 = { [WeakSet]: a12 };
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v16 = new Uint8Array(255);
FuzzerInjectionPoint(10);
v16.find(f10);
FuzzerInjectionPoint(11);