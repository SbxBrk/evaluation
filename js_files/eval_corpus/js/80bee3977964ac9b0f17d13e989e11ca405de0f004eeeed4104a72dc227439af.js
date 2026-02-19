
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-307.6646509013117,0.8177814180772811,Infinity,-1.3637457405476447e+308,7.04194550397267,-1000.0,0.46226957132580526,-4.0,-5.977176625685761];
FuzzerInjectionPoint(2);
v0.fill(v0, v0);
FuzzerInjectionPoint(3);
let v4 = BigInt64Array.length;
FuzzerInjectionPoint(4);
v4--;
FuzzerInjectionPoint(5);
v4++;
FuzzerInjectionPoint(6);
v4++;
FuzzerInjectionPoint(7);
const v8 = new BigInt64Array(v4);
FuzzerInjectionPoint(8);
Object.defineProperty(v8, 1, { writable: true, configurable: true, enumerable: true, value: v0.join(1073741825) });
FuzzerInjectionPoint(9);
v8["sort"]();
FuzzerInjectionPoint(10);