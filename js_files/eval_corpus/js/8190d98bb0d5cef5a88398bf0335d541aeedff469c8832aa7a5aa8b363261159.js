
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [1.3898810927626292e+308,548.292357131538,1e-15,-Infinity,0.12217425297018814,-1e-15,1.7976931348623157e+308,5.0,-0.0,310898.12638533465];
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    return {};
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v1.toString = f2;
FuzzerInjectionPoint(6);
try { ("Hw").normalize(v1); } catch (e) {}
FuzzerInjectionPoint(7);