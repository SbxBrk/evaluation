
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 100; v0++) {
FuzzerInjectionPoint(2);
    const v8 = {

        valueOf() {
FuzzerInjectionPoint(4);
            const v2 = {};
FuzzerInjectionPoint(5);
            const v4 = d8.serializer;
FuzzerInjectionPoint(6);
            const t2 = v4.serialize;
FuzzerInjectionPoint(7);
            v4.deserialize(t2(v2));
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    v8.valueOf();
FuzzerInjectionPoint(11);
}