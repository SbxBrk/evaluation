
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8Array(4096);
FuzzerInjectionPoint(2);
const v5 = [3485,3485];
FuzzerInjectionPoint(3);
const v7 = Reflect.apply(v3.fill, v3, v5);
FuzzerInjectionPoint(4);
v7[3585] = v7;
FuzzerInjectionPoint(5);
const v12 = {

    toString(a9, a10) {
FuzzerInjectionPoint(7);
        return a9.sort();
FuzzerInjectionPoint(8);
    },

};
FuzzerInjectionPoint(10);
v12.toString(v3);