
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor();
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    return `4294967295${647512162n}1073741824`;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v2.valueOf = f3;
FuzzerInjectionPoint(6);
const t5 = v2.Intl.NumberFormat;
FuzzerInjectionPoint(7);
t5().formatRangeToParts(v2, -9223372036854775807n);
FuzzerInjectionPoint(8);