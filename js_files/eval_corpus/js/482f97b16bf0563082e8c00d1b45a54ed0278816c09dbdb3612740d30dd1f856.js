
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 5; v0++) {
FuzzerInjectionPoint(2);
    const v2 = [-2,65536,-712549247,-9007199254740990];
FuzzerInjectionPoint(3);
    const v4 = [-26551,-26551,v2];
FuzzerInjectionPoint(4);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(5);
        try {
FuzzerInjectionPoint(6);
            f5();
FuzzerInjectionPoint(7);
        } catch(e10) {
FuzzerInjectionPoint(8);
            const v11 = { ...v4 };
FuzzerInjectionPoint(9);
            const v13 = d8.serializer;
FuzzerInjectionPoint(10);
            const t9 = v13.serialize;
FuzzerInjectionPoint(11);
            v13.deserialize(t9(v11));
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        return a6;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    v2[536870889] = 536870889;
FuzzerInjectionPoint(16);
    f5();
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);