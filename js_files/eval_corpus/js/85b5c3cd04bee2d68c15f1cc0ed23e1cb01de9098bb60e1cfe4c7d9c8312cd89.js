
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Map {

    toString(a3, a4) {
FuzzerInjectionPoint(3);
    }

}
FuzzerInjectionPoint(5);
const v5 = new C1();
FuzzerInjectionPoint(6);
try { Reflect.construct(v5); } catch (e) {}