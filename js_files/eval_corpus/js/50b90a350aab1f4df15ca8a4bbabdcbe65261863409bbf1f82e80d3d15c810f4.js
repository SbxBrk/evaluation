
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-3.0];
FuzzerInjectionPoint(2);
const v1 = %WasmArray();
FuzzerInjectionPoint(3);
const v3 = [-195.9747112704382,NaN,639.4777101822372,-0.0,0.02378792146182207];
FuzzerInjectionPoint(4);
Reflect.defineProperty(v3, v3, v1);
FuzzerInjectionPoint(5);
new Uint8ClampedArray(536870889);
FuzzerInjectionPoint(6);