
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    return -16.020569028483578;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
C1[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(7);
const t6 = constructor().Intl.NumberFormat;
FuzzerInjectionPoint(8);
t6().formatRange(C1, C1);