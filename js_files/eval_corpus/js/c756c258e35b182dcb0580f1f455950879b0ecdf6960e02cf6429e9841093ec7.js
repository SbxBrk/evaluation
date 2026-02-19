
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int32Array(4096);
FuzzerInjectionPoint(2);
const v8 = {

    get f() {
FuzzerInjectionPoint(4);
        let v4 = this;
FuzzerInjectionPoint(5);
        let v6 = undefined;
FuzzerInjectionPoint(6);
        [,,v6,...v4] = v3;
FuzzerInjectionPoint(7);
        JSON.stringify(v4, "function");
FuzzerInjectionPoint(8);
        return 4096;
FuzzerInjectionPoint(9);
    },

};
FuzzerInjectionPoint(11);
const v9 = { ...v8 };