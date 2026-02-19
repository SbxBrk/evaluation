
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(2);
    const v1 = new Map();
FuzzerInjectionPoint(3);
    const v2 = [-4096,6,977938630,35991,536870887];
FuzzerInjectionPoint(4);
    v2[7] = v1;
FuzzerInjectionPoint(5);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(6);
        try {
FuzzerInjectionPoint(7);
            f3();
FuzzerInjectionPoint(8);
        } catch(e8) {
FuzzerInjectionPoint(9);
            const v9 = { [-2]: v2 };
FuzzerInjectionPoint(10);
            const v11 = d8.serializer;
FuzzerInjectionPoint(11);
            const t10 = v11.serialize;
FuzzerInjectionPoint(12);
            v11.deserialize(t10(v9));
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        return a4;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    f3(f3, f3, Map);
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);