
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [65536,65535,1500388643,16,38993,13,65537];
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    return 619;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v2.toString = f3;
FuzzerInjectionPoint(6);
const v5 = [268435456,536870889,-8,-1843,5,-9007199254740990,1750688647];
FuzzerInjectionPoint(7);
v5.numeric = 738818.3000453543;
FuzzerInjectionPoint(8);
("R1").localeCompare(v2, "symbol", v5);
FuzzerInjectionPoint(9);