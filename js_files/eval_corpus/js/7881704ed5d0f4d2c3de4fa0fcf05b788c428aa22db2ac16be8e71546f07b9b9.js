
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v4 = new WeakMap(a1);
FuzzerInjectionPoint(3);
    class C5 {

        constructor(a7, a8) {
FuzzerInjectionPoint(5);
            v4.set(v4);
FuzzerInjectionPoint(6);
        }

    }
FuzzerInjectionPoint(8);
    new C5();
FuzzerInjectionPoint(9);
    return gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0();