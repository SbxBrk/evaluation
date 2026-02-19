
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    ("unscopables").endsWith("unscopables");
FuzzerInjectionPoint(3);
    let v3;
FuzzerInjectionPoint(4);
    try {
FuzzerInjectionPoint(5);
    const t0 = "unscopables";
FuzzerInjectionPoint(6);
    v3 = t0();
FuzzerInjectionPoint(7);
    } catch (e) {}
FuzzerInjectionPoint(8);
    v3 ?? v3;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);