
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array();
FuzzerInjectionPoint(2);
v2[103] = -0.0;
FuzzerInjectionPoint(3);
const v4 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(4);
function f5(a6) {
FuzzerInjectionPoint(5);
    return a6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f7(a8, a9) {
FuzzerInjectionPoint(8);
    return ({}).constructor.values(v2);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f5[Symbol.species] = f7;
FuzzerInjectionPoint(11);
v4.constructor = f5;
FuzzerInjectionPoint(12);
v4.concat();
FuzzerInjectionPoint(13);