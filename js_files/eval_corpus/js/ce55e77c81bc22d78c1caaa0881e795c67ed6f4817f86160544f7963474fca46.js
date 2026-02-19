
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [4.0,-0.5566045977644336,-2.0,-2.2250738585072014e-308,0.4193209184861473,1.0,-2.220446049250313e-16,-338226.1821895611,0.2066420719741613,-1000.0];
FuzzerInjectionPoint(2);
const v8 = {

    toString(a2, a3) {
FuzzerInjectionPoint(4);
        Int32Array.unit = v0;
FuzzerInjectionPoint(5);
        (6).toLocaleString("number", Int32Array);
FuzzerInjectionPoint(6);
        return a3;
FuzzerInjectionPoint(7);
    },

};
FuzzerInjectionPoint(9);
try { v8.toString(); } catch (e) {}