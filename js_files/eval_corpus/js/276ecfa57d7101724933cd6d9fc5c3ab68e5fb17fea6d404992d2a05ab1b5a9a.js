
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i2 = 0, i3 = 10;

    (() => {
FuzzerInjectionPoint(3);
        const v5 = new Set();
FuzzerInjectionPoint(4);
        function f6(a7, a8, a9) {
FuzzerInjectionPoint(5);
            try {
FuzzerInjectionPoint(6);
                f6(a7, i2, i2);
FuzzerInjectionPoint(7);
            } catch(e11) {
FuzzerInjectionPoint(8);
                const v12 = { [-2]: v5 };
FuzzerInjectionPoint(9);
                const v14 = d8.serializer;
FuzzerInjectionPoint(10);
                const t7 = v14.serialize;
FuzzerInjectionPoint(11);
                v14.deserialize(t7(v12));
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            return a8;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        f6();
FuzzerInjectionPoint(16);
        return i3;
FuzzerInjectionPoint(17);
    })();

    i3--) {
FuzzerInjectionPoint(19);
}