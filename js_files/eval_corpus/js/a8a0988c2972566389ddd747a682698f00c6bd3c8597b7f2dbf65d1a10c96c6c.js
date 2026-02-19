
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v5 = constructor(a2, constructor, WeakSet, WeakSet, WeakSet).Intl;
FuzzerInjectionPoint(3);
    v5.localeMatcher = constructor;
FuzzerInjectionPoint(4);
    const t3 = v5.ListFormat;
FuzzerInjectionPoint(5);
    new t3(constructor, v5);
FuzzerInjectionPoint(6);
    return v5;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
WeakSet[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(9);
const v11 = new ArrayBuffer(ArrayBuffer);
FuzzerInjectionPoint(10);
const v13 = new DataView(v11);
FuzzerInjectionPoint(11);
try { v13.getFloat16(WeakSet); } catch (e) {}
FuzzerInjectionPoint(12);