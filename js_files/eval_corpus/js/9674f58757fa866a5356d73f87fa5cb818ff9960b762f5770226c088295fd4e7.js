
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-9007199254740991,16,723481485,34814,10,2147483649,-128,65537];
FuzzerInjectionPoint(2);
v0[5] = v0;
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    return v0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v2 = f1();
FuzzerInjectionPoint(7);
f1().includes(v2, v2);
FuzzerInjectionPoint(8);