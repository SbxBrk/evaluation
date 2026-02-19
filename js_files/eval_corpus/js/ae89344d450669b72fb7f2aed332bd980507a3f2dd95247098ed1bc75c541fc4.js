
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Uint8Array(4096);
FuzzerInjectionPoint(2);
v4.fill(14);
FuzzerInjectionPoint(3);
const v7 = [-536870912,14];
FuzzerInjectionPoint(4);
Reflect.apply(v4.fill, v4, v7);
FuzzerInjectionPoint(5);
const v14 = {

    toString(a11, a12) {
FuzzerInjectionPoint(7);
        a11.sort();
FuzzerInjectionPoint(8);
        return v4;
FuzzerInjectionPoint(9);
    },

};
FuzzerInjectionPoint(11);
v14.toString(v4);