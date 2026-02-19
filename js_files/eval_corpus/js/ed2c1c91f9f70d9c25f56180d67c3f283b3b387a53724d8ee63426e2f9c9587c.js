
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8Array(4096);
FuzzerInjectionPoint(2);
const v5 = [3485];
FuzzerInjectionPoint(3);
const v6 = v3.fill;
FuzzerInjectionPoint(4);
const v7 = Reflect.apply(v6, v3, v5);
FuzzerInjectionPoint(5);
v7[1716] = v7;
FuzzerInjectionPoint(6);
const v12 = {

    toString(a9, a10) {
FuzzerInjectionPoint(8);
        a9.sort();
FuzzerInjectionPoint(9);
        return v6;
FuzzerInjectionPoint(10);
    },

};
FuzzerInjectionPoint(12);
v12.toString(v3);