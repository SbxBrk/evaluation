
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(89);
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    return Int16Array;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f5() {
FuzzerInjectionPoint(6);
    const v8 = new Float64Array(122);
FuzzerInjectionPoint(7);
    return v8;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f3[Symbol.species] = f5;
FuzzerInjectionPoint(10);
v2.constructor = f3;
FuzzerInjectionPoint(11);
v2.slice();
FuzzerInjectionPoint(12);