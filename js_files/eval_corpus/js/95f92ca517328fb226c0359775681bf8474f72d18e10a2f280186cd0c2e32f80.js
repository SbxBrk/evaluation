
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C4 extends F0 {

    constructor(a6, a7) {
FuzzerInjectionPoint(6);
        const v11 = [-10,10,-2147483649,127,60744,38882,31280,-23071,255];
FuzzerInjectionPoint(7);
        function F12(a14, a15, a16) {
FuzzerInjectionPoint(8);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
            a14[a16] = "Zzj";
FuzzerInjectionPoint(10);
            v11.length = 3172;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        new F12(v11, "Zzj", "undefined");
FuzzerInjectionPoint(13);
        super();
FuzzerInjectionPoint(14);
    }

}
FuzzerInjectionPoint(16);
new C4(C4, C4);
FuzzerInjectionPoint(17);
new C4();