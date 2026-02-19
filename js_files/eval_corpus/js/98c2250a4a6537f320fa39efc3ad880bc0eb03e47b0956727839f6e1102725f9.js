
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-366826.721786716,-1.7976931348623157e+308,0.6984290895420702,-1e-15,-7.354925890901989e+307,-9.241133795578273,0.727547165575758];
FuzzerInjectionPoint(2);
class C1 {

}
FuzzerInjectionPoint(4);
const v2 = new C1();
FuzzerInjectionPoint(5);
function f3(a4) {
FuzzerInjectionPoint(6);
    function f5(a6, a7) {
FuzzerInjectionPoint(7);
        return a4;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    try { new Promise(v2); } catch (e) {}
FuzzerInjectionPoint(10);
    const v10 = new Promise(f5);
FuzzerInjectionPoint(11);
    return v10.then(C1, v0);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f3(C1);
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(16);
f3();