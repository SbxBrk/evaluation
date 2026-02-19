
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.220446049250313e-16,-4.0,1000000000.0,140.87970149730995,412.0040667062758,4.0,-108.9135621945137,-1.5645345025673247];
FuzzerInjectionPoint(2);
const v2 = new BigUint64Array();
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    function f4(a5) {
FuzzerInjectionPoint(5);
        return BigUint64Array;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const t6 = f4.constructor;
FuzzerInjectionPoint(8);
    const v7 = t6();
FuzzerInjectionPoint(9);
    const v8 = v2.length;
FuzzerInjectionPoint(10);
    const v9 = [-1000000000000.0,2.0,-1e-15,-5.0050640670918645];
FuzzerInjectionPoint(11);
    const v10 = [3.0,-4.0,1.7976931348623157e+308,-1.0,-7.081833756406592];
FuzzerInjectionPoint(12);
    function f11(a12, a13) {
FuzzerInjectionPoint(13);
        const v14 = { 3: v10, [v0]: v9 };
FuzzerInjectionPoint(14);
        return v7;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    v8 - v8;
FuzzerInjectionPoint(17);
    return v2;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f3();
FuzzerInjectionPoint(20);
f3();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(22);
f3();
FuzzerInjectionPoint(23);