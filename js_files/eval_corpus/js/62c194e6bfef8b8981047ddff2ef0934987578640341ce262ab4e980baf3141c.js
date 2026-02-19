
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 3523;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
const v3 = [1000000.0,0.9772922419318317,1.5792716627478264e+308,-6.385762843374185e+307,-6.73334122996989,721.8428466751684,-162.74565653455,-1000000000.0,-237771.3099877463,734978.9976486457];
FuzzerInjectionPoint(4);
v3.fill(-10);
FuzzerInjectionPoint(5);
const v6 = new Int16Array(v0);
FuzzerInjectionPoint(6);
v6.set(v3);
FuzzerInjectionPoint(7);
v6["sort"]();
FuzzerInjectionPoint(8);