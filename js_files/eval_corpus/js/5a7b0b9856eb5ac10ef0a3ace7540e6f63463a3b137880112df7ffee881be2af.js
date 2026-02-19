
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 extends Uint16Array {

    209 = f0;

}
FuzzerInjectionPoint(7);
try { new C2(); } catch (e) {}
FuzzerInjectionPoint(8);
try { new C2(); } catch (e) {}