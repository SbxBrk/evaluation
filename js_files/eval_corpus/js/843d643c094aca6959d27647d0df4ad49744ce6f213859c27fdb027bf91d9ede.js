
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(4);
    const v5 = [1000000000.0,1000000000000.0,-1.6262575246699304e+308,-0.0,0.9853739248924984,-1000.0,1000000000000.0,-5927.62077511067,1.4423988569664292];
FuzzerInjectionPoint(5);
    const v6 = v5.keys();
FuzzerInjectionPoint(6);
    try { v5.reduce(a3); } catch (e) {}
FuzzerInjectionPoint(7);
    function f8() {
FuzzerInjectionPoint(8);
        return a3;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    class C9 extends f8 {

    }
FuzzerInjectionPoint(12);
    C9.name.trim.apply(C0, v6);
FuzzerInjectionPoint(13);
    return v5;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1(f1, f1);
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(17);
f1();