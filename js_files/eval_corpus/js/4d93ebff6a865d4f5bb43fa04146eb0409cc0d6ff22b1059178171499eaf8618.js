
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 extends Date {

    constructor(a4, a5) {
FuzzerInjectionPoint(3);
        super(-12);
FuzzerInjectionPoint(4);
        try { a4(-12, a5, -12, C2, -12); } catch (e) {}
FuzzerInjectionPoint(5);
        [-484650.3532841231,-Infinity,-451754.58086045575,-4.0,-9.547215675110424e+307,-1000000.0,Infinity];
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v8 = new C2();
FuzzerInjectionPoint(9);
new C2(C2, v8);