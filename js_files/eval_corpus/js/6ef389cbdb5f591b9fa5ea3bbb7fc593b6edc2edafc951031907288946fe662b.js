
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-307.6646509013117,0.8177814180772811,Infinity,-1.3637457405476447e+308,7.04194550397267,-1000.0,0.46226957132580526,-4.0,-5.977176625685761];
FuzzerInjectionPoint(2);
v0.fill();
FuzzerInjectionPoint(3);
let v2 = 1073741825;
FuzzerInjectionPoint(4);
v2--;
FuzzerInjectionPoint(5);
let v5 = BigInt64Array.length;
FuzzerInjectionPoint(6);
v5++;
FuzzerInjectionPoint(7);
v5++;
FuzzerInjectionPoint(8);
v5--;
FuzzerInjectionPoint(9);
v5++;
FuzzerInjectionPoint(10);
const v10 = new BigInt64Array(v5);
FuzzerInjectionPoint(11);
Object.defineProperty(v10, 1, { writable: true, configurable: true, enumerable: true, value: v0.join(v2) });
FuzzerInjectionPoint(12);
Object.defineProperty(v10, 2, { writable: true, configurable: true, enumerable: true, value: "1086" });
FuzzerInjectionPoint(13);
v10["sort"]();
FuzzerInjectionPoint(14);