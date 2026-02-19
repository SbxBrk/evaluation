
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.f = -536870912;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C3 extends F0 {

}
FuzzerInjectionPoint(7);
const v4 = new C3();
FuzzerInjectionPoint(8);
const v5 = v4.f;
FuzzerInjectionPoint(9);
const v9 = Math.atan2(2387, 2387);
FuzzerInjectionPoint(10);
const v11 = constructor();
FuzzerInjectionPoint(11);
v11.roundingIncrement = 5;
FuzzerInjectionPoint(12);
v11.maximumFractionDigits = v9;
FuzzerInjectionPoint(13);
const v13 = v11.Intl.NumberFormat;
FuzzerInjectionPoint(14);
v13(v13, v11).formatToParts(v5);