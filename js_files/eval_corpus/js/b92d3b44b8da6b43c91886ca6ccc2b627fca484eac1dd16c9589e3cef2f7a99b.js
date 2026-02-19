
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(4);
    do {
FuzzerInjectionPoint(5);
    } while ((() => {
FuzzerInjectionPoint(6);
            const t0 = 0;
FuzzerInjectionPoint(7);
            delete t0[C0];
FuzzerInjectionPoint(8);
            ("undefined")[5];
FuzzerInjectionPoint(9);
            C0 === "undefined";
FuzzerInjectionPoint(10);
            return 0 < 0;
FuzzerInjectionPoint(11);
        })())
FuzzerInjectionPoint(12);
    Array().find(f1);
FuzzerInjectionPoint(13);
    const t11 = Array();
FuzzerInjectionPoint(14);
    t11[103] = -0.0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v18 = f1();
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(19);
f1(C0, f1, v18);