
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 536870889;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
const v4 = new Float32Array(512);
FuzzerInjectionPoint(4);
const v7 = {

    [v0](a6) {
FuzzerInjectionPoint(6);
    },

    ...v4,

};
FuzzerInjectionPoint(9);
const v8 = { ...v7 };