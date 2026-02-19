
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-307.6646509013117,0.8177814180772811,Infinity,-1.3637457405476447e+308,7.04194550397267,-1000.0,0.46226957132580526,-4.0,-5.977176625685761];
FuzzerInjectionPoint(2);
v1.fill();
FuzzerInjectionPoint(3);
const v5 = new BigInt64Array(1000);
FuzzerInjectionPoint(4);
const v6 = v1.join(1073741825);
FuzzerInjectionPoint(5);
Object.defineProperty(v5, 1, { writable: true, configurable: true, enumerable: true, value: v6 });
FuzzerInjectionPoint(6);
Object.defineProperty(v5, 2, { writable: true, configurable: true, enumerable: true, value: v6 });
FuzzerInjectionPoint(7);
v5["sort"]();
FuzzerInjectionPoint(8);