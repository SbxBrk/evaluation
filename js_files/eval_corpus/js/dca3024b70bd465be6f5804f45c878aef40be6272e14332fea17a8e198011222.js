
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1997678962n;
FuzzerInjectionPoint(2);
const v1 = v0--;
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    let v6 = ([9007199254740990,-9007199254740990,256]).slice().push(v0);
FuzzerInjectionPoint(5);
    v6--;
FuzzerInjectionPoint(6);
    return v6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2(v1);
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);