
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
const v4 = {

    get unscopables() {
FuzzerInjectionPoint(4);
        const v3 = v0.constructor.prototype;
FuzzerInjectionPoint(5);
        v3.e = v3;
FuzzerInjectionPoint(6);
        return v0;
FuzzerInjectionPoint(7);
    },

};
FuzzerInjectionPoint(9);
v4.unscopables;
FuzzerInjectionPoint(10);
try {
FuzzerInjectionPoint(11);
    const v8 = new Int16Array(2147483647);
FuzzerInjectionPoint(12);
    for (const v9 in v8) {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
} catch(e10) {
FuzzerInjectionPoint(15);
}