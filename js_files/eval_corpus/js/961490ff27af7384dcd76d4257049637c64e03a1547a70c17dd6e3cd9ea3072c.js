
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-307.6646509013117,0.8177814180772811,Infinity,-1.3637457405476447e+308,7.04194550397267,-1000.0,0.46226957132580526,-4.0,-5.977176625685761];
FuzzerInjectionPoint(2);
v1.fill();
FuzzerInjectionPoint(3);
let v3 = 1073741825;
FuzzerInjectionPoint(4);
v3--;
FuzzerInjectionPoint(5);
const v6 = new BigInt64Array(1000);
FuzzerInjectionPoint(6);
Object.defineProperty(v6, 1, { writable: true, configurable: true, enumerable: true, value: v1.join(v3) });
FuzzerInjectionPoint(7);
Object.defineProperty(v6, 2, { writable: true, configurable: true, enumerable: true, value: "1086" });
FuzzerInjectionPoint(8);
v6["sort"]();
FuzzerInjectionPoint(9);