
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array([1000000.0,Infinity,-621.970497923425,0.09996435330732134,1.3835327989561552,-848.8335168103904,-8.005577749317673,4.020864249757585,-1.5875600689149313e+308,3.0]);
FuzzerInjectionPoint(2);
const v6 = new BigInt64Array(1148);
FuzzerInjectionPoint(3);
Object.defineProperty(v6, 129, { writable: true, configurable: true, enumerable: true, value: v2.join(1073741825) });
FuzzerInjectionPoint(4);