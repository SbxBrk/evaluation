
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-4.0,-1.7976931348623157e+308,2.7058048086461497,302210.3825541567,-3.826045785449391e+307,-4.988681692407271,0.5840486986524744,-1000000000000.0,-4.731195881071755];
FuzzerInjectionPoint(2);
class C2 {

    constructor(a4, a5) {
FuzzerInjectionPoint(4);
        try { new C2(this, v1, "-2147483649", ...a5); } catch (e) {}
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
new C2(C2, C2);