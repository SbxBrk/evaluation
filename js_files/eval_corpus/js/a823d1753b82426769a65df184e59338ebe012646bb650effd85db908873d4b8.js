
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-240.97039498487493,13660.045433826046,1.0,-7.830380569596466e+307,2.6366507059485027,-1000000000000.0,-8.479022614755279e+306,1000.0];
FuzzerInjectionPoint(2);
v1.unshift(0.04288989341770766);
FuzzerInjectionPoint(3);
let v4 = 128;
FuzzerInjectionPoint(4);
v4++;
FuzzerInjectionPoint(5);
const v6 = new Int16Array(v4);
FuzzerInjectionPoint(6);
v6.set(v1);
FuzzerInjectionPoint(7);
v6["sort"]();
FuzzerInjectionPoint(8);