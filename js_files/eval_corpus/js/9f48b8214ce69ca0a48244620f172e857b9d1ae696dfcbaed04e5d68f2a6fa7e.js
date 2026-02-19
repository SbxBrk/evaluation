
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v7 = {

    get a() {
FuzzerInjectionPoint(3);
        let v6 = arguments;
FuzzerInjectionPoint(4);
        v6 >>>= v6;
FuzzerInjectionPoint(5);
        return v6;
FuzzerInjectionPoint(6);
    },

};
FuzzerInjectionPoint(8);
const v8 = new Set();
FuzzerInjectionPoint(9);
const v9 = v8.clear;
FuzzerInjectionPoint(10);
try { v9(false, Set, "replace", v9, v9); } catch (e) {}