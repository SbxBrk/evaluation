
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
for (let v1 = 0; v1 < 100; v1++) {
FuzzerInjectionPoint(4);
    const v8 = {

        valueOf() {
FuzzerInjectionPoint(6);
            try { this(); } catch (e) {}
FuzzerInjectionPoint(7);
            ("dNd").lastIndexOf();
FuzzerInjectionPoint(8);
            const v6 = ("dNd").constructor;
FuzzerInjectionPoint(9);
            try { new v6(C0); } catch (e) {}
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    v8.valueOf(v8, v8);
FuzzerInjectionPoint(13);
}