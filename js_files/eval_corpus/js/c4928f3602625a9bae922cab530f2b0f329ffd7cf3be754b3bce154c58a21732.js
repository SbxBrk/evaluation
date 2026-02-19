
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    -9223372036854775808n === -9223372036854775808n;
FuzzerInjectionPoint(3);
    let v6 = -9223372036854775808n & -9223372036854775808n;
FuzzerInjectionPoint(4);
    v6--;
FuzzerInjectionPoint(5);
    return a3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v8 = f0();
FuzzerInjectionPoint(8);
const v9 = f0(f0, f0, f0);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0(v8, v9, v8);
FuzzerInjectionPoint(11);