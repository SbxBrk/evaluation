
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    a3++;
FuzzerInjectionPoint(3);
    return ({ c: a3, [a3]: -532021553 })[4];
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f2(3);
FuzzerInjectionPoint(6);
f2(-532021553);
FuzzerInjectionPoint(7);
function F9(a11, a12, a13) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
    this.b = f2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v14 = new F9(F9, 3, f2);
FuzzerInjectionPoint(12);
const t11 = v14.b;
FuzzerInjectionPoint(13);
t11();
FuzzerInjectionPoint(14);