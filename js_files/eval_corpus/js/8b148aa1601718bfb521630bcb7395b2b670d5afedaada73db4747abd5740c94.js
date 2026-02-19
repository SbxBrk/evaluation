
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [16764,-2147483649,-9223372036854775808,1024,9748,536870887,-1919162870];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return 2863;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(v1, "toString", { writable: true, configurable: true, enumerable: true, value: f2 });
FuzzerInjectionPoint(6);
Object.defineProperty([1020978082,1185749877,1073741824,-46057,-9223372036854775807,4,1073741824,1268,443388003,1885777381], v1, { writable: true, configurable: true, enumerable: true, value: v1 });
FuzzerInjectionPoint(7);