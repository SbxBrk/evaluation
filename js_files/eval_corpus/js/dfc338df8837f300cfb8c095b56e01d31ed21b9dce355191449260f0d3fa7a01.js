
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = (a5, a6, a7) => {
FuzzerInjectionPoint(2);
    const v8 = Int32Array && a5;
FuzzerInjectionPoint(3);
    class C10 {

        249 = v8;

        static [Float64Array];

    }
FuzzerInjectionPoint(7);
    new C10();
FuzzerInjectionPoint(8);
    new C10();
FuzzerInjectionPoint(9);
    gc({ execution: "sync", type: "minor" });
FuzzerInjectionPoint(10);
};
FuzzerInjectionPoint(11);
for (let v21 = 0; v21 < 100; v21++) {
FuzzerInjectionPoint(12);
    v4();
FuzzerInjectionPoint(13);
}