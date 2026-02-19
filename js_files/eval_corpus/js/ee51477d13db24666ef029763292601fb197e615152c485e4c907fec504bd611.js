
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f5(a6, a7) {
FuzzerInjectionPoint(5);
    a7 ?? a7;
FuzzerInjectionPoint(6);
    try { Array.apply(a6, 120); } catch (e) {}
FuzzerInjectionPoint(7);
    const v11 = Array();
FuzzerInjectionPoint(8);
    const v12 = { __proto__: v11 };
FuzzerInjectionPoint(9);
    try { v12.findLast(); } catch (e) {}
FuzzerInjectionPoint(10);
    return -1n;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
WeakSet[Symbol.toPrimitive] = f5;
FuzzerInjectionPoint(13);
function f16(a17, a18) {
FuzzerInjectionPoint(14);
    const v19 = { [WeakSet]: a18 };
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v22 = new Uint8Array(255);
FuzzerInjectionPoint(17);
v22.find(f16);
FuzzerInjectionPoint(18);