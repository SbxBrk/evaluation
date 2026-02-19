
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [0.23447543093306,-1.1331787258489516,-2.0,0.4980565166996248,2.2250738585072014e-308,2.4421252311334734e+307,-855534.7188129753,-0.0];
FuzzerInjectionPoint(2);
v1.fill(3237).unshift(3237);
FuzzerInjectionPoint(3);
const v7 = Reflect.apply(String.fromCodePoint, String, v1);
FuzzerInjectionPoint(4);
try { JSON.parse(v7); } catch (e) {}
FuzzerInjectionPoint(5);