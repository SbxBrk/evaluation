
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = String.fromCodePoint(65536);
FuzzerInjectionPoint(2);
const v3 = [65536];
FuzzerInjectionPoint(3);
const v5 = JSON.stringify(v3, v3, v2);
FuzzerInjectionPoint(4);
const v8 = {

    get f() {
FuzzerInjectionPoint(6);
        try { JSON.parse(v5); } catch (e) {}
FuzzerInjectionPoint(7);
        return 65536;
FuzzerInjectionPoint(8);
    },

};
FuzzerInjectionPoint(10);
const v9 = { ...v8 };