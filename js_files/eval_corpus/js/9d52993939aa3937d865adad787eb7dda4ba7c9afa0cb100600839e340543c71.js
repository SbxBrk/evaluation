
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(3127, 3127, 3127);
FuzzerInjectionPoint(2);
const v4 = [2,5,-13,1,13,-4294967295,268435440,4294967297];
FuzzerInjectionPoint(3);
for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(4);
    const v6 = Array(3127);
FuzzerInjectionPoint(5);
    v4[3127] = v5;
FuzzerInjectionPoint(6);
    v6.concat(v4);
FuzzerInjectionPoint(7);
    v4.__proto__ = v2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);