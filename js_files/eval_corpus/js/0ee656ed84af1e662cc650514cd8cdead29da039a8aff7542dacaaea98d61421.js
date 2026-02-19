
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [1000000.0,0.9772922419318317,1.5792716627478264e+308,-6.385762843374185e+307,-6.73334122996989,721.8428466751684,-162.74565653455,-1000000000.0,-237771.3099877463,734978.9976486457];
FuzzerInjectionPoint(2);
v3.push(Uint16Array);
FuzzerInjectionPoint(3);
v3.fill(-2147483649);
FuzzerInjectionPoint(4);
const v7 = new Int8Array(128);
FuzzerInjectionPoint(5);
v7.set(v3);
FuzzerInjectionPoint(6);
v7["sort"]();
FuzzerInjectionPoint(7);