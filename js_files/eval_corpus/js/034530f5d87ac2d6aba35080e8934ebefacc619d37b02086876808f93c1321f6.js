
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [1,178300583,-1073741824,48392,2147483648];
FuzzerInjectionPoint(2);
const v3 = [-15,65536,-9223372036854775808];
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    v2.length >>= 1.0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v3.valueOf = f4;
FuzzerInjectionPoint(7);
v2.indexOf(4096, v3);
FuzzerInjectionPoint(8);