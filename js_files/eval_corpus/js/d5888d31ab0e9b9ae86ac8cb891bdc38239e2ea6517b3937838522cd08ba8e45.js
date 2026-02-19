
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v1 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    return a3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f2[Symbol.species] = f2;
FuzzerInjectionPoint(7);
v1.constructor = f2;
FuzzerInjectionPoint(8);
const v7 = [-1838,908941924,-61700,268435440,-15,-7920,65536,-4096,-13,37974];
FuzzerInjectionPoint(9);
v1.concat(v7, v7, v1, v0);
FuzzerInjectionPoint(10);