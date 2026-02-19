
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

    4294967296 = f0;

}
FuzzerInjectionPoint(7);
try { C2.of(); } catch (e) {}
FuzzerInjectionPoint(8);
try { new C2(); } catch (e) {}