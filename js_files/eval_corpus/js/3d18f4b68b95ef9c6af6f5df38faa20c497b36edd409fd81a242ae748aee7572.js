
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = new FinalizationRegistry(Date);
FuzzerInjectionPoint(3);
    class C4 {

        valueOf(a6, a7) {
FuzzerInjectionPoint(5);
            a6 * a6;
FuzzerInjectionPoint(6);
            try { a7.reduceRight(v3); } catch (e) {}
FuzzerInjectionPoint(7);
        }

    }
FuzzerInjectionPoint(9);
    const v10 = new C4();
FuzzerInjectionPoint(10);
    const v14 = new Uint16Array(140);
FuzzerInjectionPoint(11);
    for (const v15 in v14) {
FuzzerInjectionPoint(12);
        v10.valueOf(8n);
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return C4;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0.apply(f0, f0);