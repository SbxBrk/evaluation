
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    constructor(a5, a6, a7) {
FuzzerInjectionPoint(3);
        const v8 = this.constructor;
FuzzerInjectionPoint(4);
        try { new v8(a6, this, 2003314802); } catch (e) {}
FuzzerInjectionPoint(5);
        this.toString = a6;
FuzzerInjectionPoint(6);
        a7 % a7;
FuzzerInjectionPoint(7);
        -3n ? a5 : -3n;
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
C3.name;
FuzzerInjectionPoint(11);
new C3(-3n);
FuzzerInjectionPoint(12);
new C3();
FuzzerInjectionPoint(13);
const v18 = {};
FuzzerInjectionPoint(14);
new Uint16Array();
FuzzerInjectionPoint(15);
[Infinity,2.7332483312086726,8.368747529709364e+307];