
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor(-9223372036854775807n, 512n, 512n, -9223372036854775807n);
FuzzerInjectionPoint(2);
function f4(a5) {
FuzzerInjectionPoint(3);
    return `4294967295${512n}1073741824`;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v3.valueOf = f4;
FuzzerInjectionPoint(6);
const t5 = v3.Intl.NumberFormat;
FuzzerInjectionPoint(7);
t5(512n).formatRangeToParts(v3, -9223372036854775807n);
FuzzerInjectionPoint(8);