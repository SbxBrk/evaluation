
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(?<a>)+/mudgiy;
FuzzerInjectionPoint(2);
const v4 = {

    toString(a2, a3) {
FuzzerInjectionPoint(4);
        a2[v0] = v0;
FuzzerInjectionPoint(5);
        return v0;
FuzzerInjectionPoint(6);
    },

};
FuzzerInjectionPoint(8);
try { v4.propertyIsEnumerable(v4); } catch (e) {}