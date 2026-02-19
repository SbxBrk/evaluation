
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(1024);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    return BigInt64Array;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f4() {
FuzzerInjectionPoint(6);
    return v2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3[Symbol.species] = f4;
FuzzerInjectionPoint(9);
v2.constructor = f3;
FuzzerInjectionPoint(10);
v2.slice();
FuzzerInjectionPoint(11);