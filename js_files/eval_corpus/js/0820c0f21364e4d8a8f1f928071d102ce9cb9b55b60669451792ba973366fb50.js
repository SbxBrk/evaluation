
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(696170010);
FuzzerInjectionPoint(2);
const v6 = {

    get f() {
FuzzerInjectionPoint(4);
        let v5;
FuzzerInjectionPoint(5);
        try { v5 = JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(6);
        return v5;
FuzzerInjectionPoint(7);
    },

    c: v2,

};
FuzzerInjectionPoint(10);
const v7 = { ...v6 };