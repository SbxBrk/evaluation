
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v12 = {

    [""]: 1,

    get f() {
FuzzerInjectionPoint(4);
        function* f5(a6, a7, a8) {
FuzzerInjectionPoint(5);
            yield* Int8Array;
FuzzerInjectionPoint(6);
            return Int8Array;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        const v9 = f5();
FuzzerInjectionPoint(9);
        try { v9.toArray(v9); } catch (e) {}
FuzzerInjectionPoint(10);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(11);
        return Int8Array;
FuzzerInjectionPoint(12);
    },

};
FuzzerInjectionPoint(14);
const v13 = { ...v12 };