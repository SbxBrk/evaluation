
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-240.97039498487493,13660.045433826046,1.0,-7.830380569596466e+307,2.6366507059485027,-1000000000000.0,-8.479022614755279e+306,1000.0];
FuzzerInjectionPoint(2);
v0[0] = -9.669007513562892e+307;
FuzzerInjectionPoint(3);
const v4 = new Int16Array(128);
FuzzerInjectionPoint(4);
v4.set(v0);
FuzzerInjectionPoint(5);
v4["sort"]();
FuzzerInjectionPoint(6);