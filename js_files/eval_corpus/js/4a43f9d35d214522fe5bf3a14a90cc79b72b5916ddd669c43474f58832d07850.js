
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-9007199254740990,-2071911518,268435439,-2147483649];
FuzzerInjectionPoint(2);
const v2 = [257,-268435456,64,39124,1073741824,10,-16,-9007199254740991,268435441];
FuzzerInjectionPoint(3);
class C3 {

}
FuzzerInjectionPoint(5);
class C4 {

    toString(a6, a7) {
FuzzerInjectionPoint(7);
        const v8 = [WeakMap,...a6];
FuzzerInjectionPoint(8);
        v1(v2, C3, v8, v8);
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
const v10 = new C4();
FuzzerInjectionPoint(12);
try { v10.toString(C4, C4, C4, v10, v10); } catch (e) {}