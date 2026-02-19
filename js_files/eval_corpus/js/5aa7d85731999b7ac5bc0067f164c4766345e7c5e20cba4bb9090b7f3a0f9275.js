
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [WeakSet,WeakSet,WeakSet,WeakSet,WeakSet];
FuzzerInjectionPoint(2);
const v2 = [-307.6646509013117,0.8177814180772811,Infinity,-1.3637457405476447e+308,7.04194550397267,-1000.0,0.46226957132580526,-4.0,-5.977176625685761];
FuzzerInjectionPoint(3);
v2.fill();
FuzzerInjectionPoint(4);
let v4 = 1073741825;
FuzzerInjectionPoint(5);
v4--;
FuzzerInjectionPoint(6);
let v7 = v1.length;
FuzzerInjectionPoint(7);
v7++;
FuzzerInjectionPoint(8);
const v9 = new BigInt64Array(v7);
FuzzerInjectionPoint(9);
Object.defineProperty(v9, 1, { writable: true, configurable: true, enumerable: true, value: v2.join(v4) });
FuzzerInjectionPoint(10);
Object.defineProperty(v9, 2, { writable: true, configurable: true, enumerable: true, value: "1086" });
FuzzerInjectionPoint(11);
v9["sort"]();
FuzzerInjectionPoint(12);