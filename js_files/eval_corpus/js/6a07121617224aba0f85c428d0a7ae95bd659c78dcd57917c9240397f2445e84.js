
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [10,1000,64,373680851,256,-128,-488766045,-2,256,-14];
FuzzerInjectionPoint(2);
v0["indexOf"](v0, ...[-1.2085599750124365e+308,3.0,0.35947850013920835,5.0,0.5220250560707604,-6.289896944630238]);
FuzzerInjectionPoint(3);