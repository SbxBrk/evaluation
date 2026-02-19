
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [-2106628158,0,-1013819009,1328679272,6,-2,2147483648,-50134,-17205,-206592434];
FuzzerInjectionPoint(2);
const v4 = [-10,10,-2147483649,127,60744,38882,31280,-23071,255];
FuzzerInjectionPoint(3);
function F5(a7, a8, a9) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    a7[a9] = "Zzj";
FuzzerInjectionPoint(6);
    v4.length = 3172;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F5(v3, "undefined", "undefined");
FuzzerInjectionPoint(9);
new F5(v4, "Zzj", "undefined");
FuzzerInjectionPoint(10);