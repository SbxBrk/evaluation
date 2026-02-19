
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v5 = Math.ceil(a3);
FuzzerInjectionPoint(3);
    class C6 {

        o(a8) {
FuzzerInjectionPoint(5);
        }

    }
FuzzerInjectionPoint(7);
    const v9 = new C6();
FuzzerInjectionPoint(8);
    try { v9.o(Math, v9, a3, v5); } catch (e) {}
FuzzerInjectionPoint(9);
    v5++;
FuzzerInjectionPoint(10);
    return a1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0(f0, f0(), f0);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();