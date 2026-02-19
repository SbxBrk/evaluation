
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [3474];
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    a3.f = a4;
FuzzerInjectionPoint(4);
    const t3 = ({ 105: a3 })[105];
FuzzerInjectionPoint(5);
    t3.f = a3;
FuzzerInjectionPoint(6);
    return a4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2(v0);
FuzzerInjectionPoint(9);
f2(Math.__proto__);
FuzzerInjectionPoint(10);