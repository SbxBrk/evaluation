
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = false.__proto__;
FuzzerInjectionPoint(2);
const v6 = {

    [undefined]: v2,

    get f() {
FuzzerInjectionPoint(5);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(6);
    },

};
FuzzerInjectionPoint(8);
const v7 = { ...v6 };