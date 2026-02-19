
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(111, { maxByteLength: 1073741824 });
FuzzerInjectionPoint(2);
const v6 = new Float64Array(v4);
FuzzerInjectionPoint(3);
const v9 = {

    get unscopables() {
FuzzerInjectionPoint(5);
        return this.constructor;
FuzzerInjectionPoint(6);
    },

};
FuzzerInjectionPoint(8);
v9.unscopables.entries(v6);