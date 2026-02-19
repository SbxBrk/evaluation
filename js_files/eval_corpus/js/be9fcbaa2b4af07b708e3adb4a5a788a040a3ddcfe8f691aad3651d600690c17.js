
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = Array();
FuzzerInjectionPoint(3);
    const v6 = { __proto__: v5 };
FuzzerInjectionPoint(4);
    v6.entries(v6, f2, WeakSet, v5);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
WeakSet[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(7);
function f10(a11, a12) {
FuzzerInjectionPoint(8);
    const v13 = { [WeakSet]: a12 };
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v16 = new Uint8Array(255);
FuzzerInjectionPoint(11);
v16.find(f10);
FuzzerInjectionPoint(12);