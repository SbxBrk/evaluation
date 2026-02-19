
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    constructor(a5, a6) {
FuzzerInjectionPoint(3);
        a5[a6];
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
const v8 = new C3(1.602339680070605e+308, "getDay");
FuzzerInjectionPoint(7);
new C3(v8, 2147483648);