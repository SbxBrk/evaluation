
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.06519181630908022,2.2250738585072014e-308,-534.0409103694758,-531927.8970591967];
FuzzerInjectionPoint(2);
class C2 {

    valueOf(a4, a5, a6, a7) {
FuzzerInjectionPoint(4);
        a4 **= a7;
FuzzerInjectionPoint(5);
        Object.defineProperty(v0, "length", { writable: true, value: 1073741824 });
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
class C8 extends C2 {

}
FuzzerInjectionPoint(10);
const v9 = new C8();
FuzzerInjectionPoint(11);
const v10 = new C8();
FuzzerInjectionPoint(12);
v10.valueOf(v9);