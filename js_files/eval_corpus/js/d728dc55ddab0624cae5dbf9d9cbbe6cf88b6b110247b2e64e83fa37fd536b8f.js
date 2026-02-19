
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Uint8Array(4096);
FuzzerInjectionPoint(2);
const v6 = [3485,1048];
FuzzerInjectionPoint(3);
const v7 = v4.fill;
FuzzerInjectionPoint(4);
Reflect.apply(v7, v4, v6);
FuzzerInjectionPoint(5);
const v13 = {

    toString(a10, a11) {
FuzzerInjectionPoint(7);
        a10.sort(a11, this, v7, a10, v6);
FuzzerInjectionPoint(8);
        return this;
FuzzerInjectionPoint(9);
    },

};
FuzzerInjectionPoint(11);
v13.toString(v4);