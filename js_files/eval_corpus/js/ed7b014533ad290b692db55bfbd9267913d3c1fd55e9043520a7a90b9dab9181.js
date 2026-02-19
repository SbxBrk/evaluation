
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    const v6 = constructor().Intl;
FuzzerInjectionPoint(3);
    v6.type = 74;
FuzzerInjectionPoint(4);
    const t3 = v6.ListFormat;
FuzzerInjectionPoint(5);
    new t3(constructor, v6);
FuzzerInjectionPoint(6);
    return 74;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
WeakSet[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(9);
const v12 = new ArrayBuffer();
FuzzerInjectionPoint(10);
const v14 = new DataView(v12);
FuzzerInjectionPoint(11);
try { v14.getFloat16(WeakSet); } catch (e) {}
FuzzerInjectionPoint(12);