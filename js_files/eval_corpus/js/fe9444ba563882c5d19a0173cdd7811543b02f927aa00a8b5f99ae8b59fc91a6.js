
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
let v5 = v4.f;
FuzzerInjectionPoint(9);
v5++;
FuzzerInjectionPoint(10);
const v10 = Math.atan2(2387, 2387);
FuzzerInjectionPoint(11);
const v12 = constructor();
FuzzerInjectionPoint(12);
v12.roundingIncrement = 5;
FuzzerInjectionPoint(13);
v12.maximumFractionDigits = v10;
FuzzerInjectionPoint(14);
const v14 = v12.Intl.NumberFormat;
FuzzerInjectionPoint(15);
v14(v14, v12).formatToParts(v5);