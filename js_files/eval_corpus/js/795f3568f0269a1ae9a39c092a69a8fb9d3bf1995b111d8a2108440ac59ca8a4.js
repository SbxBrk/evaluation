
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v8 = {

    [-1024]: undefined,

    [undefined](a3, a4) {
FuzzerInjectionPoint(4);
    },

    get f() {
FuzzerInjectionPoint(6);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(7);
        return undefined;
FuzzerInjectionPoint(8);
    },

};
FuzzerInjectionPoint(10);
const v9 = { ...v8 };