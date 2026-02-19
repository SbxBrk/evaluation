
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 5;
FuzzerInjectionPoint(2);
const v1 = v0--;
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    return v0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v0 *= v1;
FuzzerInjectionPoint(7);
const v5 = Math.atan2(2387, 2387);
FuzzerInjectionPoint(8);
const v7 = constructor(v5, constructor, f2, constructor);
FuzzerInjectionPoint(9);
v7.roundingIncrement = v0;
FuzzerInjectionPoint(10);
v7.maximumFractionDigits = v5;
FuzzerInjectionPoint(11);
const v9 = v7.Intl.NumberFormat;
FuzzerInjectionPoint(12);
v9(v9, v7);
FuzzerInjectionPoint(13);