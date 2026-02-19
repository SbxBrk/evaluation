
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [4.0,-514693.11538302054,-297909.1887709042,0.0,273.4575965389688,-1000000.0];
FuzzerInjectionPoint(2);
class C1 {

    m(a3, a4) {
FuzzerInjectionPoint(4);
        const v6 = [v0,v0];
FuzzerInjectionPoint(5);
        Reflect.apply(v0.concat, a4, v6);
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v9 = new C1();
FuzzerInjectionPoint(9);
try { v9.m(); } catch (e) {}