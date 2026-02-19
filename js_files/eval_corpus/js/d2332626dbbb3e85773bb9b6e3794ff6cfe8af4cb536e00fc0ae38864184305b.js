
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
for (let v1 = 0; v1 < 100; v1++) {
FuzzerInjectionPoint(4);
    const v7 = {

        valueOf() {
FuzzerInjectionPoint(6);
            try { this(); } catch (e) {}
FuzzerInjectionPoint(7);
            const t1 = ("dNd").constructor;
FuzzerInjectionPoint(8);
            new t1(C0);
FuzzerInjectionPoint(9);
            return v1;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    v7.valueOf();
FuzzerInjectionPoint(13);
}