
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(2);
const v7 = {

    toString(a3, a4) {
FuzzerInjectionPoint(4);
        [v1,...a3] > -6996n;
FuzzerInjectionPoint(5);
        return this;
FuzzerInjectionPoint(6);
    },

};
FuzzerInjectionPoint(8);
try { v7.toString(); } catch (e) {}