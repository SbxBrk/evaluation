
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2391,-16,4096,129,127,3663,-7,536870912,-5354,-9223372036854775807];
FuzzerInjectionPoint(2);
const v1 = [16,-4294967295];
FuzzerInjectionPoint(3);
class C2 {

    constructor(a4) {
FuzzerInjectionPoint(5);
        for (const v5 in a4) {
FuzzerInjectionPoint(6);
            v1[40] ^= a4;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
new C2(v0);
FuzzerInjectionPoint(11);
new C2(v1);