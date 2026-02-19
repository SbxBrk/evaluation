
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1,-13,2147483648];
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    return f1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
for (let v3 = 0; v3 < 50; v3++) {
FuzzerInjectionPoint(6);
    v0.forEach(f1);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v7 = String.fromCodePoint(65536);
FuzzerInjectionPoint(9);
const v10 = Array(17601);
FuzzerInjectionPoint(10);
v10.fill();
FuzzerInjectionPoint(11);
v10[8697] = v7;
FuzzerInjectionPoint(12);
JSON.stringify(v10);
FuzzerInjectionPoint(13);