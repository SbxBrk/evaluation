
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[2147483647,9007199254740990,-1270423985,-13,536870912,10000,529911671];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    a2++;
FuzzerInjectionPoint(4);
    !a3;
FuzzerInjectionPoint(5);
    a2 % a2;
FuzzerInjectionPoint(6);
    const v7 = { [a2]: a2, d: a2 };
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v10 = new Uint8Array(255);
FuzzerInjectionPoint(9);
v10.find(f1);
FuzzerInjectionPoint(10);