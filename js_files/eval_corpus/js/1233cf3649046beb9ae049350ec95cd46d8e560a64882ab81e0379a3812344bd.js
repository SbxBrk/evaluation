
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 extends Set {

}
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    return 15 >>> 15;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
C2.toString = f3;
FuzzerInjectionPoint(7);
const t6 = constructor().Intl.DateTimeFormat;
FuzzerInjectionPoint(8);
t6().formatToParts(C2);