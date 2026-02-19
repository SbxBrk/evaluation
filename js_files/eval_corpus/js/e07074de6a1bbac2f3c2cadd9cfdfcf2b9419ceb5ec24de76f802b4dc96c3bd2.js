
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static toString(a2, a3) {
FuzzerInjectionPoint(3);
        super.d = C0;
FuzzerInjectionPoint(4);
        let {"a":v4,"e":v5,"f":v6,...v7} = a2;
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
const v8 = new C0();
FuzzerInjectionPoint(8);
const v9 = v8.constructor;
FuzzerInjectionPoint(9);
try { v9.propertyIsEnumerable(v9); } catch (e) {}