
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [7,-3,4096,2147483649,1024,536870912,-5,536870889,3];
FuzzerInjectionPoint(2);
const v3 = [-15,65536,-9223372036854775808];
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    v2.length >>= -3.0;
FuzzerInjectionPoint(5);
    ({}).constructor.preventExtensions(v2);
FuzzerInjectionPoint(6);
    return -3.0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v3.valueOf = f4;
FuzzerInjectionPoint(9);
v2.includes(4096, v3);
FuzzerInjectionPoint(10);