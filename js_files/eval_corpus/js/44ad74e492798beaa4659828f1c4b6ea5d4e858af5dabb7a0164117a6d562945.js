
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = { __proto__: null };
FuzzerInjectionPoint(3);
    const v3 = [-865879.4747004735];
FuzzerInjectionPoint(4);
    const v5 = Symbol.description;
FuzzerInjectionPoint(5);
    class C6 {

        #n(a8, a9, a10, a11) {
FuzzerInjectionPoint(7);
            v5(v3);
FuzzerInjectionPoint(8);
        }

    }
FuzzerInjectionPoint(10);
    return C6;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();