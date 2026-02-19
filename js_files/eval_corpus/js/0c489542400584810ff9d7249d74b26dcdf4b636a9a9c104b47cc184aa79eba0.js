
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
            const v4 = "536870912" + v2;
FuzzerInjectionPoint(5);
            v4.localeCompare("536870912", v4);
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
    } catch(e6) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0(f0(f0));
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);