
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    return v0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Date[Symbol.species] = f1;
FuzzerInjectionPoint(6);
const v5 = [24903];
FuzzerInjectionPoint(7);
v5.constructor = Date;
FuzzerInjectionPoint(8);
v5.flat().shift();
FuzzerInjectionPoint(9);