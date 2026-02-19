
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1000.0,NaN,-1.1302532161155372e+308,4.906368422983423,1000000.0,734.9835391872427,2.220446049250313e-16,-1.7976931348623157e+308,1000.0,2.220446049250313e-16];
FuzzerInjectionPoint(2);
class C3 {

    constructor(a5, a6, a7) {
FuzzerInjectionPoint(4);
        a5[a6] = this;
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
try { new C3("gBk", "gBk"); } catch (e) {}
FuzzerInjectionPoint(8);
new C3(v0, 11);