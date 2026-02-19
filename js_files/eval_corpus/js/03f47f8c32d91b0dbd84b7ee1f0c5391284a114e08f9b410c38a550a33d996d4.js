
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v10 = {

    get f() {
FuzzerInjectionPoint(3);
        function* f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
            yield* a4;
FuzzerInjectionPoint(5);
            return 174;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        const v7 = f3();
FuzzerInjectionPoint(8);
        try { v7.toArray(v7, 174); } catch (e) {}
FuzzerInjectionPoint(9);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(10);
        return this;
FuzzerInjectionPoint(11);
    },

};
FuzzerInjectionPoint(13);
const v11 = { ...v10 };