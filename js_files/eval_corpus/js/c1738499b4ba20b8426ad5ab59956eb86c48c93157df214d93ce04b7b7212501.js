
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new Uint8Array(4096);
FuzzerInjectionPoint(2);
const v7 = [3485,Int8Array,2];
FuzzerInjectionPoint(3);
Reflect.apply(v5.fill, v5, v7);
FuzzerInjectionPoint(4);
const v14 = {

    toString(a11, a12) {
FuzzerInjectionPoint(6);
        a11.sort();
FuzzerInjectionPoint(7);
        return Uint8Array;
FuzzerInjectionPoint(8);
    },

};
FuzzerInjectionPoint(10);
v14.toString(v5);