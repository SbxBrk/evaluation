
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Uint8Array(4096);
FuzzerInjectionPoint(2);
const v6 = [3485,14];
FuzzerInjectionPoint(3);
Reflect.apply(v4.fill, v4, v6);
FuzzerInjectionPoint(4);
const v13 = {

    toString(a10, a11) {
FuzzerInjectionPoint(6);
        a10.sort();
FuzzerInjectionPoint(7);
        return 14;
FuzzerInjectionPoint(8);
    },

};
FuzzerInjectionPoint(10);
v13.toString(v4);