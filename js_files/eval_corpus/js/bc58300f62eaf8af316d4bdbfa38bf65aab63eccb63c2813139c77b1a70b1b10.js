
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [25684,18067,9007199254740990,0,-21357,-52367,-1073741824,4];
FuzzerInjectionPoint(2);
v2.copyWithin(Int8Array, 7);
FuzzerInjectionPoint(3);
const v6 = new Uint8Array(4096);
FuzzerInjectionPoint(4);
const v12 = {

    toString(a8, a9) {
FuzzerInjectionPoint(6);
        a8.set(v2);
FuzzerInjectionPoint(7);
        a8.sort();
FuzzerInjectionPoint(8);
        return a9;
FuzzerInjectionPoint(9);
    },

};
FuzzerInjectionPoint(11);
v12.toString(v6);