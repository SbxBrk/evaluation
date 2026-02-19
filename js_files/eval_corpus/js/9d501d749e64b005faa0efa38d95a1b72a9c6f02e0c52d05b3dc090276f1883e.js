
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(4096);
FuzzerInjectionPoint(2);
const v7 = {

    get f() {
FuzzerInjectionPoint(4);
        let v3 = this;
FuzzerInjectionPoint(5);
        let v5 = undefined;
FuzzerInjectionPoint(6);
        [,,v5,...v3] = v2;
FuzzerInjectionPoint(7);
        JSON.stringify(v3);
FuzzerInjectionPoint(8);
        return Int32Array;
FuzzerInjectionPoint(9);
    },

};
FuzzerInjectionPoint(11);
const v8 = { ...v7 };