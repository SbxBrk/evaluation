
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = [2.220446049250313e-16,1000.0,-811553.6237014285,-3.0,-4.626582922345388e+307,94.34595222297776,3.0,-1.6160458233455692,0.8668152202160813];
FuzzerInjectionPoint(3);
    const v5 = [399.71370536778045];
FuzzerInjectionPoint(4);
    const v7 = [v5,[-1.7976931348623157e+308,-2.220446049250313e-16,-0.44581556289513813,3.292719458069917e+307]];
FuzzerInjectionPoint(5);
    const v8 = [v4,v7,v4,v5,v7];
FuzzerInjectionPoint(6);
    [v5,v5,v8,v8];
FuzzerInjectionPoint(7);
    function f10() {
FuzzerInjectionPoint(8);
        return v7;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    function f11(a12, a13) {
FuzzerInjectionPoint(11);
        return Math.log2(Math);
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f11(f0, f0);
FuzzerInjectionPoint(14);
    function f17() {
FuzzerInjectionPoint(15);
        return f17;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    class C18 extends f17 {

    }
FuzzerInjectionPoint(19);
    return f0;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v19 = f0();
FuzzerInjectionPoint(22);
f0();
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(24);
f0(v19, f0, f0);