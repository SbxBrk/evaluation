
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    return 38813n << 38813n;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
C1.toString = f2;
FuzzerInjectionPoint(7);
const t6 = this.Intl.NumberFormat;
FuzzerInjectionPoint(8);
t6().formatRange(9007199254740991, C1);