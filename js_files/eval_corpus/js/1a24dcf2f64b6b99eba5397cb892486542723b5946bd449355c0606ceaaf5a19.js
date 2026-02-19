
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3, a4) {
FuzzerInjectionPoint(3);
        function f5(a6, a7, a8) {
FuzzerInjectionPoint(4);
            const v10 = new ArrayBuffer(a4, ArrayBuffer);
FuzzerInjectionPoint(5);
            const v12 = new DataView(v10);
FuzzerInjectionPoint(6);
            try { v12.setFloat64(); } catch (e) {}
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        f5(f5(10000, a3, a3), C1, a3);
FuzzerInjectionPoint(9);
        %OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(10);
        f5();
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
new C1();
FuzzerInjectionPoint(14);
new C1(10000);
FuzzerInjectionPoint(15);
("source").toLowerCase();