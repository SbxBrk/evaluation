
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [536870912,4];
FuzzerInjectionPoint(3);
    function f3(a4) {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    Object.defineProperty(v2, "p8", { configurable: true, set: f3 });
FuzzerInjectionPoint(6);
    v2[8] = 6.832527073193283;
FuzzerInjectionPoint(7);
    v2[891033400] = v2[5];
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);