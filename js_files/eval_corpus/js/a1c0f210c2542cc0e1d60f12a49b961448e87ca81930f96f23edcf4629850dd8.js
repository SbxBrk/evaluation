
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [3.0,-606075.2423685474,0.5580680368578104,NaN,-1000.0,5.384624128965619,-1.0,-1.7976931348623157e+308];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return v0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C3 extends f2 {

    constructor(a5, a6) {
FuzzerInjectionPoint(7);
        super();
FuzzerInjectionPoint(8);
        super.length = -9007199254740992;
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
try { new C3(); } catch (e) {}