
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3) {
FuzzerInjectionPoint(3);
        const v4 = this.constructor;
FuzzerInjectionPoint(4);
        try { new v4(); } catch (e) {}
FuzzerInjectionPoint(5);
    }

    e = 7.269643800284302e+307;

    static a;

}
FuzzerInjectionPoint(9);
new C1();
FuzzerInjectionPoint(10);
class C7 extends C1 {

}
FuzzerInjectionPoint(12);
new C7();
FuzzerInjectionPoint(13);
new C7();
FuzzerInjectionPoint(14);
class C10 extends C7 {

}
FuzzerInjectionPoint(16);
new C10();
FuzzerInjectionPoint(17);
([127,-1065656546,512]).toString();