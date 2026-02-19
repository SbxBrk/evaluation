
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
v0[2] = v0;
FuzzerInjectionPoint(3);
const v1 = [v0];
FuzzerInjectionPoint(4);
const v3 = constructor();
FuzzerInjectionPoint(5);
const v8 = {

    [""]: v1,

    get f() {
FuzzerInjectionPoint(8);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(9);
        return v3;
FuzzerInjectionPoint(10);
    },

};
FuzzerInjectionPoint(12);
const v9 = { ...v8 };