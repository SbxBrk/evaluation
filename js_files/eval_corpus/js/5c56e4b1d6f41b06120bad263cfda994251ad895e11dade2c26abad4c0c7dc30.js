
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-1000.0,0.7450776787292706,2.2250738585072014e-308,-1000.0,-117.61858385497612,-46844.24190719484,1.5586213738445479e+308,-4.208198633761642];
FuzzerInjectionPoint(2);
try { Date.UTC(v1, 2639, v1, v1, Date, 2, 127n); } catch (e) {}
FuzzerInjectionPoint(3);