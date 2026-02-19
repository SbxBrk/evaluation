
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1.6569100294004997];
FuzzerInjectionPoint(2);
const v1 = [-970.2915340387585,-0.7017798262560255,1000000.0];
FuzzerInjectionPoint(3);
const v2 = [-1.7976931348623157e+308,0.1997132567825165,320524.4198435885,0.344453477396064,-2.0,37622.021474518];
FuzzerInjectionPoint(4);
let v3;
FuzzerInjectionPoint(5);
try { v3 = v2(); } catch (e) {}
FuzzerInjectionPoint(6);
v2[10] = v3;
FuzzerInjectionPoint(7);
v1[Symbol.isConcatSpreadable];
FuzzerInjectionPoint(8);
class C7 {

    constructor(a9) {
FuzzerInjectionPoint(10);
        (a9 ^ a9) >> (65535 ^ 65535);
FuzzerInjectionPoint(11);
    }

    static o(a15, a16, a17) {
FuzzerInjectionPoint(13);
        try { C7(Symbol); } catch (e) {}
FuzzerInjectionPoint(14);
        a16.b = C7;
FuzzerInjectionPoint(15);
        return Symbol;
FuzzerInjectionPoint(16);
    }

    8;

    c;

    #f = v2;

}
FuzzerInjectionPoint(21);
new C7(v0);
FuzzerInjectionPoint(22);
class C20 {

    #n(a22, a23) {
FuzzerInjectionPoint(24);
        v2[a23] ^= a22;
FuzzerInjectionPoint(25);
    }

}