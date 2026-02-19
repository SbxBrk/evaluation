
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [3.891486066968273,-127.097257977558,4.0,2.0,5.0,1.7976931348623157e+308,-106.3437617654281,5.0];
FuzzerInjectionPoint(2);
const v4 = new Uint8Array(4096);
FuzzerInjectionPoint(3);
v4.set(v0);
FuzzerInjectionPoint(4);
const v7 = [3485,3485];
FuzzerInjectionPoint(5);
const v8 = v4.fill;
FuzzerInjectionPoint(6);
Reflect.apply(v8, v4, v7);
FuzzerInjectionPoint(7);
const v14 = {

    toString(a11, a12) {
FuzzerInjectionPoint(9);
        a11.sort();
FuzzerInjectionPoint(10);
        return v8;
FuzzerInjectionPoint(11);
    },

};
FuzzerInjectionPoint(13);
v14.toString(v4);