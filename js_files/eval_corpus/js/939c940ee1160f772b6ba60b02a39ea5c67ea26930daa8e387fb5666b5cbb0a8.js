
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 extends C0 {

    n(a3, a4) {
FuzzerInjectionPoint(5);
    }

    set f(a6) {
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
const v7 = new C1();
FuzzerInjectionPoint(10);
v7 >= C1;
FuzzerInjectionPoint(11);
v7[218] = C0;