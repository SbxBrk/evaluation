
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float64Array();
FuzzerInjectionPoint(2);
with (v1) {
FuzzerInjectionPoint(3);
    [Infinity,1.5349967268015633e+308,2.2250738585072014e-308,-1e-15,-4.158408409163414,-899.666634119024,3.0,2.2250738585072014e-308,-1.6604912276152051e+308,536545.5280125993];
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);