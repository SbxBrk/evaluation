
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

const v2 = this.DisposableStack;

const v3 = v2.prototype;

try { v3.adopt(); } catch (e) {}

const v5 = new v2(C0, C0);

v5.defer(C0);

try { v5.dispose(); } catch (e) {}