
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 2;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
const v6 = new Uint8Array(4096);
FuzzerInjectionPoint(4);
const v8 = [3485,Int8Array,v0];
FuzzerInjectionPoint(5);
Reflect.apply(v6.fill, v6, v8);
FuzzerInjectionPoint(6);
const v15 = {

    toString(a12, a13) {
FuzzerInjectionPoint(8);
        a12.sort();
FuzzerInjectionPoint(9);
        return 3485;
FuzzerInjectionPoint(10);
    },

};
FuzzerInjectionPoint(12);
v15.toString(v6);