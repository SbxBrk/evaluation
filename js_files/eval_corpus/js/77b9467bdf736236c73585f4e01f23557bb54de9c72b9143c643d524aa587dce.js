
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 0.9465582471935173;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
function f3(a4) {
FuzzerInjectionPoint(4);
    const v5 = -1000000.0 - v0;
FuzzerInjectionPoint(5);
    function f6() {
FuzzerInjectionPoint(6);
        return v5;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f6.caller = f6;
FuzzerInjectionPoint(9);
    return -1000000.0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(14);
f3(-1000000.0);
FuzzerInjectionPoint(15);