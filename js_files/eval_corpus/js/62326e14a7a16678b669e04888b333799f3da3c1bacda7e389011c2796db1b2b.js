
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [25684,18067,9007199254740990,0,-21357,-52367,-1073741824,4];
FuzzerInjectionPoint(2);
const v3 = new Uint8Array(4096);
FuzzerInjectionPoint(3);
const v9 = {

    toString(a5, a6) {
FuzzerInjectionPoint(5);
        a5.set(v0);
FuzzerInjectionPoint(6);
        a5.sort();
FuzzerInjectionPoint(7);
        return Uint8Array;
FuzzerInjectionPoint(8);
    },

};
FuzzerInjectionPoint(10);
v9.toString(v3);