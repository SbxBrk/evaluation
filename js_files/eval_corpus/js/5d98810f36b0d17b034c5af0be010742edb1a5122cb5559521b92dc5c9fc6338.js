
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 9;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    const v7 = Math.log(v0);
FuzzerInjectionPoint(5);
    const v9 = ({}).constructor;
FuzzerInjectionPoint(6);
    const v11 = v9.seal(v9(v0));
FuzzerInjectionPoint(7);
    v7.d = v9;
FuzzerInjectionPoint(8);
    return v11;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f2(f2, f2, f2);
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(13);
f2(f2, v0, f2);
FuzzerInjectionPoint(14);