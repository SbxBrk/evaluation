
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
switch (C0) {

    case C0:
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v1 = C0.d;
FuzzerInjectionPoint(7);
try { v1(v1, v1); } catch (e) {}