
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-307.6646509013117,0.8177814180772811,Infinity,-1.3637457405476447e+308,7.04194550397267,-1000.0,0.46226957132580526,-4.0,-5.977176625685761];
FuzzerInjectionPoint(2);
v2.fill();
FuzzerInjectionPoint(3);
const v5 = new BigUint64Array(1000);
FuzzerInjectionPoint(4);
Object.defineProperty(v5, 1, { writable: true, configurable: true, enumerable: true, value: v2.join(1073741825) });
FuzzerInjectionPoint(5);
Object.defineProperty(v5, 2, { writable: true, configurable: true, enumerable: true, value: "1086" });
FuzzerInjectionPoint(6);
v5["sort"]();
FuzzerInjectionPoint(7);