
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = {

    get f() {
FuzzerInjectionPoint(3);
        const v4 = new Proxy(this, {});
FuzzerInjectionPoint(4);
        try { JSON.stringify(v4); } catch (e) {}
FuzzerInjectionPoint(5);
    },

};
FuzzerInjectionPoint(7);
const v7 = { ...v6 };