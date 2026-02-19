
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = { e: null };
FuzzerInjectionPoint(2);
const v3 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(3);
const v7 = {

    d: v2,

    [v3]: -256n,

    get f() {
FuzzerInjectionPoint(7);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(8);
        return v2;
FuzzerInjectionPoint(9);
    },

};
FuzzerInjectionPoint(11);
const v8 = { ...v7 };