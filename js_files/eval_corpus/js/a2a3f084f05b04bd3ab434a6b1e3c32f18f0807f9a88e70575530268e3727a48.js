
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    let v3 = 10;
FuzzerInjectionPoint(3);
    v3--;
FuzzerInjectionPoint(4);
    for (; v3--;) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    class C7 extends Set {

        constructor(a9, a10, a11, a12) {
FuzzerInjectionPoint(8);
            const t7 = "n";
FuzzerInjectionPoint(9);
            t7.length ??= v3;
FuzzerInjectionPoint(10);
        }

    }
FuzzerInjectionPoint(12);
    return f0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0(f0, f0);
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();