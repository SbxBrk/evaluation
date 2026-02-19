
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Set {

    toString(a3) {
FuzzerInjectionPoint(3);
        Reflect.construct(a3);
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
const v6 = new C1();
FuzzerInjectionPoint(7);
const v7 = new C1();
FuzzerInjectionPoint(8);
try { v7.toString(v6); } catch (e) {}