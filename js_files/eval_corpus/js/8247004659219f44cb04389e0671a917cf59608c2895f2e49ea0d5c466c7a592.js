
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [0.23447543093306,-1.1331787258489516,-2.0,0.4980565166996248,2.2250738585072014e-308,2.4421252311334734e+307,-855534.7188129753,-0.0];
FuzzerInjectionPoint(2);
v1.fill(3237);
FuzzerInjectionPoint(3);
let v5 = BigInt64Array.length;
FuzzerInjectionPoint(4);
v5++;
FuzzerInjectionPoint(5);
v5++;
FuzzerInjectionPoint(6);
const v8 = new BigInt64Array(v5);
FuzzerInjectionPoint(7);
Object.defineProperty(v8, 0, { writable: true, configurable: true, enumerable: true, value: v1.join(1073741825) });
FuzzerInjectionPoint(8);
v8["sort"]();
FuzzerInjectionPoint(9);