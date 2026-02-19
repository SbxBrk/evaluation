
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Date(Date);
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    const v5 = new Date(a4);
FuzzerInjectionPoint(4);
    v5.toLocaleDateString(a4);
FuzzerInjectionPoint(5);
    return f3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
WeakMap.constructor = f3;
FuzzerInjectionPoint(8);
const v7 = WeakMap.constructor;
FuzzerInjectionPoint(9);
try { v7(v1); } catch (e) {}
FuzzerInjectionPoint(10);