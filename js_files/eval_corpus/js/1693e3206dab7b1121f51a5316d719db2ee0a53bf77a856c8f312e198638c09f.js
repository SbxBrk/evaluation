
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-Infinity];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v4 = new Proxy(f1, { get: v0 });
FuzzerInjectionPoint(4);
    class C5 extends v4 {

    }
FuzzerInjectionPoint(6);
    return v0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
try { f1(); } catch (e) {}