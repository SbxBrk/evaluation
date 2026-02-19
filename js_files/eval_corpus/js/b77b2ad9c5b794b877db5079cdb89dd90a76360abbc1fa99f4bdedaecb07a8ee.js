
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = [1000000000.0,1000000000000.0,-1.6262575246699304e+308,-0.0,0.9853739248924984,-1000.0,1000000000000.0,-5927.62077511067,1.4423988569664292];
FuzzerInjectionPoint(3);
    try { v4.reduce(a2); } catch (e) {}
FuzzerInjectionPoint(4);
    function f6() {
FuzzerInjectionPoint(5);
        return f6;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    class C7 extends f6 {

    }
FuzzerInjectionPoint(9);
    const v8 = C7.name;
FuzzerInjectionPoint(10);
    v8.codePointAt(v8);
FuzzerInjectionPoint(11);
    return a2;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v10 = f0(f0, f0);
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(15);
f0(v10, f0);