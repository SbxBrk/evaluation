
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    a3[4];
FuzzerInjectionPoint(3);
    const v7 = Array();
FuzzerInjectionPoint(4);
    const v8 = { __proto__: v7 };
FuzzerInjectionPoint(5);
    try { v8.forEach(); } catch (e) {}
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
WeakSet[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(8);
function f12(a13, a14) {
FuzzerInjectionPoint(9);
    a14 + a14;
FuzzerInjectionPoint(10);
    const v16 = { [WeakSet]: a14 };
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v18 = new Uint8Array(255);
FuzzerInjectionPoint(13);
v18.find(f12);
FuzzerInjectionPoint(14);