
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    toString(a2, a3, a4, a5) {
FuzzerInjectionPoint(3);
        a4.g = a4;
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
const v6 = new C0();
FuzzerInjectionPoint(7);
const v7 = v6.constructor;
FuzzerInjectionPoint(8);
const v8 = new v7();
FuzzerInjectionPoint(9);
const v9 = v8.constructor;
FuzzerInjectionPoint(10);
const v10 = new v9(C0, v7, v9);
FuzzerInjectionPoint(11);
class C12 extends Date {

}
FuzzerInjectionPoint(13);
const v13 = new C12();
FuzzerInjectionPoint(14);
try { v13.setSeconds(v13, v10); } catch (e) {}