
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(3);
        class C4 {

        }
FuzzerInjectionPoint(5);
        eval();
FuzzerInjectionPoint(6);
        let v8 = Math.abs(3.0);
FuzzerInjectionPoint(7);
        v8--;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return a1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0(f0, f0(f0, f0));
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();