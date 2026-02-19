
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [625499.5184341136,-Infinity,-3.684175711484831e+307,-2.220446049250313e-16,-5.114714251060071];
FuzzerInjectionPoint(2);
const v2 = Array(v0);
FuzzerInjectionPoint(3);
Object.defineProperty(v2, 122, { value: v0 });
FuzzerInjectionPoint(4);
JSON.stringify(v2, JSON, this.decodeURI(this, v0, this));
FuzzerInjectionPoint(5);