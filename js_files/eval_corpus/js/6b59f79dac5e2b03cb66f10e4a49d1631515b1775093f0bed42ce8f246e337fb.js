
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [0.23447543093306,-1.1331787258489516,-2.0,0.4980565166996248,2.2250738585072014e-308,2.4421252311334734e+307,-855534.7188129753,-0.0];
FuzzerInjectionPoint(2);
v1.fill();
FuzzerInjectionPoint(3);
const v4 = new BigInt64Array(256);
FuzzerInjectionPoint(4);
Object.defineProperty(v4, 128, { writable: true, configurable: true, enumerable: true, value: v1.join(256) });
FuzzerInjectionPoint(5);
v4["sort"]();
FuzzerInjectionPoint(6);