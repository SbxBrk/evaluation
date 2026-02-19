
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    try {
FuzzerInjectionPoint(5);
        /(a)/mugiy;
FuzzerInjectionPoint(6);
        new Int32Array();
FuzzerInjectionPoint(7);
        const v7 = Array(122);
FuzzerInjectionPoint(8);
        v7[40] = v7;
FuzzerInjectionPoint(9);
        [-1000000000000.0,2.0,-1e-15,-5.0050640670918645];
FuzzerInjectionPoint(10);
        const t8 = ([3.0,-4.0,1.7976931348623157e+308,-1.0,-7.081833756406592]).constructor;
FuzzerInjectionPoint(11);
        t8();
FuzzerInjectionPoint(12);
        [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(13);
        const v13 = {};
FuzzerInjectionPoint(14);
        C0.trimEnd();
FuzzerInjectionPoint(15);
    } catch(e15) {
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);
f1();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(21);
f1();