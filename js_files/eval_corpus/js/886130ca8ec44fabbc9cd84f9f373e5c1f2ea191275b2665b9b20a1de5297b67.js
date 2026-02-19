
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    return -6;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Date.valueOf = f2;
FuzzerInjectionPoint(5);
const v8 = constructor().Intl.DurationFormat;
FuzzerInjectionPoint(6);
v8.days = 1000000000000.0;
FuzzerInjectionPoint(7);
v8.years = Date;
FuzzerInjectionPoint(8);
const v9 = new v8();
FuzzerInjectionPoint(9);
try { v9.format(v8); } catch (e) {}
FuzzerInjectionPoint(10);