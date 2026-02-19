
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [Infinity,0.024207044246168596,0.8609638222557986,-5.0,-1e-15,-5.0,-4.015965005286997,-4.0];
FuzzerInjectionPoint(2);
class C1 {

}
FuzzerInjectionPoint(4);
const v2 = new C1();
FuzzerInjectionPoint(5);
const v3 = [v2];
FuzzerInjectionPoint(6);
v3[3] = v0;
FuzzerInjectionPoint(7);
JSON.stringify(v3);