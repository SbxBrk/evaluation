
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v4 = constructor(BigUint64Array, constructor).Intl;
FuzzerInjectionPoint(3);
    v4.granularity = constructor;
FuzzerInjectionPoint(4);
    const v5 = v4.Segmenter;
FuzzerInjectionPoint(5);
    new v5(v5, v4);
FuzzerInjectionPoint(6);
    return constructor;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
BigUint64Array.constructor = f1;
FuzzerInjectionPoint(9);
const v7 = BigUint64Array.constructor;
FuzzerInjectionPoint(10);
try { v7(v7, f1, BigUint64Array, v7); } catch (e) {}
FuzzerInjectionPoint(11);