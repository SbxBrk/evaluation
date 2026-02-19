
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return -2.0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = ([2.0,0.0,-4.0,1.7976931348623157e+308,-Infinity,-1.7711996825261416e+308,1.7976931348623157e+308,2.2250738585072014e-308,-934187.265878425]).toLocaleString();
FuzzerInjectionPoint(5);
const t4 = -2.0;
FuzzerInjectionPoint(6);
t4[v4] = f1;
FuzzerInjectionPoint(7);
v4.search(4294967295n);
FuzzerInjectionPoint(8);