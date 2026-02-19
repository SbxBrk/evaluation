
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2402,1610353620,-9223372036854775807,-24857,16,-1,2147161596,-12];
FuzzerInjectionPoint(2);
const v1 = [-9223372036854775807,-4,1741034969,6,-1018712021,494329965];
FuzzerInjectionPoint(3);
class C2 {

    constructor(a4) {
FuzzerInjectionPoint(5);
        super[[...v1,...v1,this,...a4]] = v0;
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v6 = new C2(v0);
FuzzerInjectionPoint(9);
const v7 = v6.constructor;
FuzzerInjectionPoint(10);
try { new v7(); } catch (e) {}