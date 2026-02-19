
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [15545];
FuzzerInjectionPoint(2);
const v5 = Reflect.apply(String.fromCodePoint, String, v3);
FuzzerInjectionPoint(3);
const v9 = Math.atan2(2387, 2387);
FuzzerInjectionPoint(4);
const v11 = constructor();
FuzzerInjectionPoint(5);
v11.roundingIncrement = 10;
FuzzerInjectionPoint(6);
v11.maximumFractionDigits = v9;
FuzzerInjectionPoint(7);
const v13 = v11.Intl.NumberFormat;
FuzzerInjectionPoint(8);
v13(v13, v11).format(v5);
FuzzerInjectionPoint(9);