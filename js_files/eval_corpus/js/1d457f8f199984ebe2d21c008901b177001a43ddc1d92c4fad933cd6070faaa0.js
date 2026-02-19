
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /8a??/dvy;
FuzzerInjectionPoint(2);
const v6 = {

    [-1024]: v0,

    get f() {
FuzzerInjectionPoint(5);
        try { JSON.parse(this); } catch (e) {}
FuzzerInjectionPoint(6);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(7);
    },

};
FuzzerInjectionPoint(9);
const v7 = { ...v6 };