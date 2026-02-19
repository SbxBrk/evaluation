
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3, a4) {
FuzzerInjectionPoint(2);
    return a1 % a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v8 = new BigUint64Array(2914);
FuzzerInjectionPoint(5);
try { v8.reduceRight(f0); } catch (e) {}
FuzzerInjectionPoint(6);
function f10(a11) {
FuzzerInjectionPoint(7);
    const v13 = Symbol.toPrimitive;
FuzzerInjectionPoint(8);
    a11[v13] = f10;
FuzzerInjectionPoint(9);
    return v13;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
try { f10.apply(); } catch (e) {}
FuzzerInjectionPoint(12);