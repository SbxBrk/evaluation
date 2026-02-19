
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [WeakSet,WeakSet];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return v1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f3(a4, a5) {
FuzzerInjectionPoint(6);
    const t5 = ({ b: f2 }).b;
FuzzerInjectionPoint(7);
    t5().unshift(a5);
FuzzerInjectionPoint(8);
    return a5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);
f3(WeakSet, f3);
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);