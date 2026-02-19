
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 9007199254740992n;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
const v2 = v0 * v0;
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    let v4 = v2.toString();
FuzzerInjectionPoint(6);
    ++v4;
FuzzerInjectionPoint(7);
    v2 == v4;
FuzzerInjectionPoint(8);
    return v4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f3.toString = f3;
FuzzerInjectionPoint(11);
f3.toString();
FuzzerInjectionPoint(12);