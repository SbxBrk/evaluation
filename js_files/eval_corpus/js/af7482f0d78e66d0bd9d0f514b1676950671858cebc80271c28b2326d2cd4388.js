
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([-2.220446049250313e-16,0.7112380519475748,-2.220446049250313e-16,NaN,1.3043302492876883e+308,-1.120508175908817e+308])[4];
FuzzerInjectionPoint(2);
const t0 = constructor().Intl.PluralRules;
FuzzerInjectionPoint(3);
const v6 = new t0();
FuzzerInjectionPoint(4);
class C8 extends v6.constructor {

}
FuzzerInjectionPoint(6);
const v9 = new C8();
FuzzerInjectionPoint(7);
v9.select(v1);