
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [3.891486066968273,-127.097257977558,4.0,2.0,5.0,1.7976931348623157e+308,-106.3437617654281,5.0];
FuzzerInjectionPoint(2);
const v3 = new Uint8Array(4096);
FuzzerInjectionPoint(3);
const v4 = v3.set(v0);
FuzzerInjectionPoint(4);
const v9 = {

    toString(a6, a7) {
FuzzerInjectionPoint(6);
        a6.sort();
FuzzerInjectionPoint(7);
        return v4;
FuzzerInjectionPoint(8);
    },

};
FuzzerInjectionPoint(10);
v9.toString(v3);