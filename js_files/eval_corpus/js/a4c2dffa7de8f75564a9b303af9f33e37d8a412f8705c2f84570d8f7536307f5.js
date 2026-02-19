
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 4294967295;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
let v2 = [0.20652769498341605];
FuzzerInjectionPoint(5);
class C3 extends f1 {

    constructor(a5, a6, a7) {
FuzzerInjectionPoint(7);
        super();
FuzzerInjectionPoint(8);
        v2 ^= v2;
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
new C3(v2, C3, v2);
FuzzerInjectionPoint(12);
function f9(a10, a11, a12) {
FuzzerInjectionPoint(13);
    function f13(a14, a15, a16) {
FuzzerInjectionPoint(14);
        v2[8] >>>= 4294967295;
FuzzerInjectionPoint(15);
        return a15;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f13(a12, a11, v2);
FuzzerInjectionPoint(18);
    %OptimizeFunctionOnNextCall(f13);
FuzzerInjectionPoint(19);
    return f13;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f9(C3, f1, f1);
FuzzerInjectionPoint(22);
f9();
FuzzerInjectionPoint(23);
f9();