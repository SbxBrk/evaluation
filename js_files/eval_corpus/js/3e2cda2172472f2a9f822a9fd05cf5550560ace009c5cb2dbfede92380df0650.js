
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Uint8Array(4096);
FuzzerInjectionPoint(2);
v4.fill(14);
FuzzerInjectionPoint(3);
const v7 = [3485,14];
FuzzerInjectionPoint(4);
const v9 = Reflect.apply(v4.fill, v4, v7);
FuzzerInjectionPoint(5);
v9[743] = v9;
FuzzerInjectionPoint(6);
const v14 = {

    toString(a11, a12) {
FuzzerInjectionPoint(8);
        a11.sort();
FuzzerInjectionPoint(9);
        return a12;
FuzzerInjectionPoint(10);
    },

};
FuzzerInjectionPoint(12);
v14.toString(v4);