
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2.220446049250313e-16,-2.2250738585072014e-308,-1.1542691526842652e+308];
FuzzerInjectionPoint(2);
const v1 = [536870888,43640,55546,1073741824,536870887,-2,-2147483648,-4294967295,-11267];
FuzzerInjectionPoint(3);
const v2 = [9007199254740990,-1065640153,64,2,-1121238691,5,268435440];
FuzzerInjectionPoint(4);
const v4 = { __proto__: v2, 4: v1, ...v0 };
FuzzerInjectionPoint(5);
v4.unshift(Int8Array);
FuzzerInjectionPoint(6);
const v8 = new Float64Array(1621);
FuzzerInjectionPoint(7);
v8.set(v4);
FuzzerInjectionPoint(8);
v8.sort();
FuzzerInjectionPoint(9);