
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-2.220446049250313e-16,-2.2250738585072014e-308,-1.1542691526842652e+308];
FuzzerInjectionPoint(2);
v1.unshift(-14219);
FuzzerInjectionPoint(3);
const v3 = [536870888,43640,55546,1073741824,536870887,-2,-2147483648,-4294967295,-11267];
FuzzerInjectionPoint(4);
const v4 = [9007199254740990,-1065640153,64,2,-1121238691,5,268435440];
FuzzerInjectionPoint(5);
const v6 = { __proto__: v4, 4: v3, ...v1 };
FuzzerInjectionPoint(6);
v6.unshift(Int8Array);
FuzzerInjectionPoint(7);
const v10 = new Float64Array(1621);
FuzzerInjectionPoint(8);
v10.set(v6);
FuzzerInjectionPoint(9);
v10.sort();
FuzzerInjectionPoint(10);